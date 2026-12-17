import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { StickerLibrary } from '../src/sticker.ts';

/** 一个字节能骗过扩展名检查就行；图库不解析图片内容。 */
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const log = {
  child() {
    return this;
  },
  info() {},
  warn() {},
  error() {},
  debug() {},
  trace() {},
  emit() {},
} as never;

describe('图库的两个根', () => {
  let base = '';
  let userDir = '';
  let builtinDir = '';

  beforeEach(async () => {
    base = await mkdtemp(join(tmpdir(), 'matrix-stickers-'));
    userDir = join(base, 'user');
    builtinDir = join(base, 'builtin');
    await mkdir(join(userDir, '日常'), { recursive: true });
    await mkdir(join(builtinDir, '自带'), { recursive: true });
    await writeFile(join(userDir, '日常', '开心.png'), PNG);
    await writeFile(join(builtinDir, '自带', '初始.png'), PNG);
  });

  afterEach(async () => {
    await rm(base, { recursive: true, force: true, maxRetries: 10, retryDelay: 20 });
  });

  it('两个根一起索引，各自按自己的根读', async () => {
    const lib = new StickerLibrary({ dir: userDir, builtinDir, log });
    expect(await lib.scan()).toBe(2);
    const ids = lib.list().map((e) => e.id);
    expect(ids).toContain('自带/初始.png');
    expect(ids).toContain('日常/开心.png');
    expect(lib.list().find((e) => e.id === '自带/初始.png')?.builtin).toBe(true);
    expect(lib.list().find((e) => e.id === '日常/开心.png')?.builtin).toBe(false);

    const fromUser = await lib.read('日常/开心.png');
    const fromBuiltin = await lib.read('自带/初始.png');
    expect(fromUser?.bytes.byteLength).toBe(PNG.byteLength);
    expect(fromBuiltin?.bytes.byteLength).toBe(PNG.byteLength);
  });

  it('同名 id 以可写根为准，用户能覆盖包里的图', async () => {
    await mkdir(join(userDir, '自带'), { recursive: true });
    await writeFile(join(userDir, '自带', '初始.png'), new Uint8Array([1, 2, 3]));
    const lib = new StickerLibrary({ dir: userDir, builtinDir, log });
    await lib.scan();
    const entry = lib.list().find((e) => e.id === '自带/初始.png');
    expect(entry?.builtin).toBe(false);
    expect(entry?.bytes).toBe(3);
  });

  it('按名字也能取到，不看是哪个根', async () => {
    const lib = new StickerLibrary({ dir: userDir, builtinDir, log });
    await lib.scan();
    expect((await lib.read('初始'))?.name).toBe('初始');
  });

  it('没配随包根时只索引用户目录', async () => {
    const lib = new StickerLibrary({ dir: userDir, log });
    expect(await lib.scan()).toBe(1);
    expect(lib.list()[0].id).toBe('日常/开心.png');
  });

  it('读不到库外的文件', async () => {
    const lib = new StickerLibrary({ dir: userDir, builtinDir, log });
    await lib.scan();
    // 图库里没有的 id 一律 null，包括用 .. 往上爬的写法。
    expect(await lib.read('../../etc/passwd')).toBeNull();
    expect(await lib.read('C:/Windows/win.ini')).toBeNull();
    expect(await lib.read('日常/不存在.png')).toBeNull();
  });

  it('非图片扩展名不进索引', async () => {
    await writeFile(join(userDir, '日常', 'note.txt'), 'hi');
    const lib = new StickerLibrary({ dir: userDir, builtinDir, log });
    expect(await lib.scan()).toBe(2);
  });
});
