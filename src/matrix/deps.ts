/**
 * 加密依赖的体检。
 *
 * `matrix-bot-sdk` 与它的原生 crypto 模块随包内置，这里只负责如实报告现状：
 * 包装没装、原生模块在不在、能不能加载。**不提供安装动作**——跑 pnpm、下载二进制
 * 这类事一旦开放给扩展，就等于把「执行任意命令」交出去；内置依赖也不需要它。
 *
 * 目录不靠猜：用 `createRequire` 解析真实位置。扩展可能被应用打包进 bot 的构建目录，
 * `import.meta.url` 与 `WorldContext.packageDir` 都指不到它。
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PACKAGE = 'matrix-bot-sdk';
const NATIVE = '@matrix-org/matrix-sdk-crypto-nodejs';

const require = createRequire(import.meta.url);

/** 扩展自己的包目录：这个文件在 `<包>/src/matrix/deps.ts`。 */
export function packageRoot(): string {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  return existsSync(join(root, 'package.json')) ? root : '';
}

/** 原生包装在哪；解析不到时返回空串。 */
export function nativeDir(): string {
  try {
    return dirname(require.resolve(`${NATIVE}/package.json`));
  } catch {
    return '';
  }
}

/** `matrix-bot-sdk` 装在哪；解析不到时返回空串。 */
export function sdkDir(): string {
  try {
    return dirname(require.resolve(`${PACKAGE}/package.json`));
  } catch {
    return '';
  }
}

export interface DepsStatus {
  /** 报告时的定位点：有原生包时是它，否则是扩展目录。 */
  packageDir: string;
  declared: boolean;
  installed: boolean;
  version: string;
  nativeInstalled: boolean;
  loadable: boolean;
  error: string;
}

/** 原生模块的 .node 文件；没有时返回空串。 */
async function nativeBinary(dir: string): Promise<string> {
  if (!dir) return '';
  try {
    const files = await readdir(dir);
    return files.find((name) => name.endsWith('.node')) ?? '';
  } catch {
    return '';
  }
}

/** 体检：声明、安装、原生模块、能否加载，四件事分开报。 */
export async function inspectDeps(): Promise<DepsStatus> {
  const sdk = sdkDir();
  const native = nativeDir();
  const status: DepsStatus = {
    packageDir: native || sdk || packageRoot(),
    declared: false,
    installed: Boolean(sdk),
    version: '',
    nativeInstalled: false,
    loadable: false,
    error: '',
  };

  if (sdk) {
    try {
      const raw = await readFile(join(sdk, 'package.json'), 'utf8');
      status.version = String((JSON.parse(raw) as { version?: unknown }).version ?? '');
      status.declared = true;
    } catch {
      // 读不到版本不影响能不能用。
    }
  }

  status.nativeInstalled = Boolean(await nativeBinary(native));

  try {
    // 它是 CJS 包（入口在 lib/index.js）。动态 import() 在扩展的 TS loader 下会被解析成
    // 包根下的 index.js，报「Cannot find package '…\index.js'」——用 require 走 CJS 解析才对。
    require(PACKAGE);
    status.loadable = true;
  } catch (error) {
    status.error = error instanceof Error ? error.message : String(error);
  }
  return status;
}
