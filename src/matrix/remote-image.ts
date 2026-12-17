/**
 * 从 http(s) 拉一张图，只放行「公网 + 真是图片」。
 *
 * 两条限制来自一次代码审查：
 *
 * 1. **只收 `image/*`**。不校验的话，模型给一个指向内网接口的地址，响应不管是 JSON
 *    还是纯文本，都会被当成图片原样上传进房间——等于给了一条读内网、把结果带出去的路。
 * 2. **只收公网地址**。本机、局域网、链路本地地址一律拒绝；跳转也逐跳校验，否则一个
 *    公网地址 302 到 `http://192.168.1.1/` 就绕过去了。
 *
 * 域名会被解析成 IP 再判断，不只比对字面量：`localtest.me` 这类域名指向回环，只看
 * 主机名会漏。解析后仍可能被 DNS 重绑定绕过（解析与连接之间换一次答案），彻底的做法
 * 是连到解析出的 IP 上，这里没做到——但已经挡住了「随手写个内网地址」的整类情况。
 */
import { lookup } from 'node:dns/promises';

/** 跳转链最多跟这么多跳。 */
const MAX_REDIRECTS = 5;

export interface RemoteImage {
  bytes: Uint8Array;
  mime: string;
  name: string;
}

export interface FetchImageOptions {
  maxBytes: number;
  timeoutMs?: number;
  /** 测试注入用。 */
  fetchImpl?: typeof fetch;
  /** 测试注入用：返回这个主机解析出的全部 IP。 */
  resolveImpl?: (hostname: string) => Promise<string[]>;
}

export type RemoteImageResult = { ok: true; image: RemoteImage } | { ok: false; reason: string };

/** IPv4 里不属于「公网」的段。 */
const PRIVATE_V4: Array<[string, number]> = [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 4],
  ['240.0.0.0', 4],
];

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

/** 这个 IP 是不是公网地址；判断不了时按「不是」处理。 */
export function isPublicAddress(ip: string): boolean {
  const addr = ip.trim().toLowerCase();

  // IPv4 映射的 IPv6 地址按内层判断。
  const mapped = addr.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return isPublicAddress(mapped[1]);

  const asInt = ipv4ToInt(addr);
  if (asInt !== null) {
    for (const [base, bits] of PRIVATE_V4) {
      const baseInt = ipv4ToInt(base);
      if (baseInt === null) continue;
      const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
      if ((asInt & mask) >>> 0 === (baseInt & mask) >>> 0) return false;
    }
    return true;
  }

  if (!addr.includes(':')) return false;
  if (addr === '::' || addr === '::1') return false;
  if (/^f[cd][0-9a-f]{2}:/.test(addr)) return false; // fc00::/7 唯一本地
  if (/^fe[89ab][0-9a-f]:/.test(addr)) return false; // fe80::/10 链路本地
  if (/^ff[0-9a-f]{2}:/.test(addr)) return false; // ff00::/8 组播
  if (/^2001:db8:/.test(addr)) return false; // 文档地址
  return true;
}

/** 主机名解析出的每个 IP 都必须是公网；解析不出来也算不过。 */
async function assertPublicHost(hostname: string, resolveImpl: (host: string) => Promise<string[]>): Promise<void> {
  const bare = hostname.replace(/^\[|\]$/g, '').toLowerCase().replace(/\.$/, '');
  if (!bare) throw new Error('地址里没有主机名');
  if (bare === 'localhost' || bare.endsWith('.localhost') || bare.endsWith('.local')) {
    throw new Error('本机地址');
  }
  const addresses = ipv4ToInt(bare) !== null || bare.includes(':') ? [bare] : await resolveImpl(bare);
  if (addresses.length === 0) throw new Error('解析不出地址');
  for (const address of addresses) {
    if (!isPublicAddress(address)) throw new Error('本机或内网地址');
  }
}

/** 读响应体，边读边数，超过上限立刻停。 */
async function readCapped(response: Response, maxBytes: number): Promise<Uint8Array> {
  const declared = Number(response.headers.get('content-length') ?? '');
  if (Number.isFinite(declared) && declared > maxBytes) throw new Error(`图片太大（${declared} 字节）`);
  const stream = response.body;
  if (!stream) {
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.byteLength > maxBytes) throw new Error(`图片太大（${bytes.byteLength} 字节）`);
    return bytes;
  }
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new Error(`图片太大（超过 ${maxBytes} 字节）`);
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

/**
 * 拉一张远程图片。失败时给出能直接写进工具回执的原因。
 */
export async function fetchRemoteImage(url: string, options: FetchImageOptions): Promise<RemoteImageResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const resolveImpl =
    options.resolveImpl ?? (async (host: string) => (await lookup(host, { all: true, verbatim: true })).map((r) => r.address));
  const timeoutMs = options.timeoutMs ?? 20_000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  timer.unref?.();
  try {
    let current = url;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      let parsed: URL;
      try {
        parsed = new URL(current);
      } catch {
        return { ok: false, reason: '地址不是合法的 URL' };
      }
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return { ok: false, reason: '只支持 http(s) 地址' };
      }
      try {
        await assertPublicHost(parsed.hostname, resolveImpl);
      } catch (error) {
        return {
          ok: false,
          reason: `不接受这个地址：${error instanceof Error ? error.message : String(error)}`,
        };
      }

      const response = await fetchImpl(current, {
        signal: controller.signal,
        // 自己跟跳转：每一跳都要重新校验地址，交给 fetch 跟就漏掉了。
        redirect: 'manual',
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) return { ok: false, reason: '跳转没有给出新地址' };
        if (hop === MAX_REDIRECTS) return { ok: false, reason: '跳转次数太多' };
        current = new URL(location, current).toString();
        continue;
      }
      if (!response.ok) return { ok: false, reason: `服务器回了 ${response.status}` };

      const mime = (response.headers.get('content-type') ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
      if (!mime.startsWith('image/')) {
        return { ok: false, reason: `响应不是图片（${mime || '没有类型'}）` };
      }

      const bytes = await readCapped(response, options.maxBytes);
      if (bytes.byteLength === 0) return { ok: false, reason: '拿到的图片是空的' };
      const name = parsed.pathname.split('/').pop()?.split(/[?#]/)[0] || 'image';
      return { ok: true, image: { bytes, mime, name } };
    }
    return { ok: false, reason: '跳转次数太多' };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return { ok: false, reason: reason === 'This operation was aborted' ? '取图超时' : reason };
  } finally {
    clearTimeout(timer);
  }
}
