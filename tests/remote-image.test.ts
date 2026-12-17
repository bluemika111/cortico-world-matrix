import { describe, expect, it } from 'vitest';
import { fetchRemoteImage, isPublicAddress } from '../src/matrix/remote-image.ts';

/** 一张最小的 PNG 头，够当字节用。 */
const PNG_BYTES = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function imageResponse(bytes = PNG_BYTES, mime = 'image/png'): Response {
  return new Response(bytes, { status: 200, headers: { 'content-type': mime } });
}

/** 只认公网的解析结果；测试里不真的查 DNS。 */
const publicResolver = async () => ['93.184.216.34'];
const loopbackResolver = async () => ['127.0.0.1'];
const lanResolver = async () => ['192.168.1.10'];

describe('isPublicAddress', () => {
  it('公网地址放行', () => {
    expect(isPublicAddress('93.184.216.34')).toBe(true);
    expect(isPublicAddress('8.8.8.8')).toBe(true);
    expect(isPublicAddress('2606:4700:4700::1111')).toBe(true);
  });

  it('本机与内网地址拒绝', () => {
    for (const ip of [
      '127.0.0.1',
      '0.0.0.0',
      '10.1.2.3',
      '172.16.0.1',
      '172.31.255.254',
      '192.168.1.1',
      '169.254.1.1',
      '100.64.0.1',
      '224.0.0.1',
      '::1',
      '::',
      'fe80::1',
      'fc00::1',
      'fd12:3456::1',
      'ff02::1',
      '::ffff:192.168.1.1',
    ]) {
      expect(isPublicAddress(ip), ip).toBe(false);
    }
  });

  it('172.32.0.1 不在 172.16/12 里，算公网', () => {
    expect(isPublicAddress('172.32.0.1')).toBe(true);
  });

  it('看不懂的串按不安全处理', () => {
    expect(isPublicAddress('not-an-ip')).toBe(false);
    expect(isPublicAddress('')).toBe(false);
  });
});

describe('fetchRemoteImage', () => {
  it('公网图片正常取回', async () => {
    const result = await fetchRemoteImage('https://example.com/a.png', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.image.mime).toBe('image/png');
      expect(result.image.name).toBe('a.png');
      expect(result.image.bytes.byteLength).toBe(PNG_BYTES.byteLength);
    }
  });

  it('字面量内网地址直接拒绝，连请求都不发', async () => {
    let called = false;
    const result = await fetchRemoteImage('http://192.168.1.1/admin', {
      maxBytes: 1024,
      fetchImpl: async () => {
        called = true;
        return imageResponse();
      },
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
    expect(called).toBe(false);
    if (!result.ok) expect(result.reason).toContain('内网');
  });

  it('localhost 拒绝', async () => {
    const result = await fetchRemoteImage('http://localhost:8080/x.png', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
  });

  it('域名解析到回环也拒绝', async () => {
    const result = await fetchRemoteImage('https://localtest.me/x.png', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(),
      resolveImpl: loopbackResolver,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain('内网');
  });

  it('域名解析到局域网拒绝', async () => {
    const result = await fetchRemoteImage('https://evil.example/x.png', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(),
      resolveImpl: lanResolver,
    });
    expect(result.ok).toBe(false);
  });

  it('响应不是 image/* 时拒绝', async () => {
    const result = await fetchRemoteImage('https://example.com/secret.json', {
      maxBytes: 1024,
      fetchImpl: async () => new Response('{"token":"x"}', { status: 200, headers: { 'content-type': 'application/json' } }),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain('不是图片');
  });

  it('没有 content-type 也拒绝', async () => {
    const result = await fetchRemoteImage('https://example.com/x', {
      maxBytes: 1024,
      fetchImpl: async () => new Response('hello', { status: 200 }),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
  });

  it('跳转到内网地址被拒，且不跟过去', async () => {
    const seen: string[] = [];
    const result = await fetchRemoteImage('https://example.com/r', {
      maxBytes: 1024,
      fetchImpl: async (input) => {
        const url = String(input);
        seen.push(url);
        if (url === 'https://example.com/r') {
          return new Response(null, { status: 302, headers: { location: 'http://192.168.1.1/secret.png' } });
        }
        return imageResponse();
      },
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
    // 只请求了第一跳，第二跳因为地址不合格没有发出去。
    expect(seen).toEqual(['https://example.com/r']);
  });

  it('跳转到另一个公网图片则放行', async () => {
    const result = await fetchRemoteImage('https://example.com/r', {
      maxBytes: 1024,
      fetchImpl: async (input) =>
        String(input) === 'https://example.com/r'
          ? new Response(null, { status: 301, headers: { location: 'https://cdn.example.com/b.png' } })
          : imageResponse(),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.image.name).toBe('b.png');
  });

  it('超过上限的图片拒绝', async () => {
    const big = new Uint8Array(4096);
    const result = await fetchRemoteImage('https://example.com/big.png', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(big),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain('太大');
  });

  it('服务器报错时给出状态码', async () => {
    const result = await fetchRemoteImage('https://example.com/x.png', {
      maxBytes: 1024,
      fetchImpl: async () => new Response('nope', { status: 404 }),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain('404');
  });

  it('非 http(s) 协议拒绝', async () => {
    const result = await fetchRemoteImage('file:///C:/Windows/win.ini', {
      maxBytes: 1024,
      fetchImpl: async () => imageResponse(),
      resolveImpl: publicResolver,
    });
    expect(result.ok).toBe(false);
  });
});
