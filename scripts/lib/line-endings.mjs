import { isUtf8 } from "node:buffer";
import { readFileSync, writeFileSync } from "node:fs";

import { listPackageFiles } from "./digest.mjs";

const BINARY_ASSET = /\.(?:avif|gif|ico|jpe?g|png|webp|bmp|mp[34]|ogg|wav|webm|woff2?|ttf|otf|glb|wasm|zip|gz)$/i;
const BINARY_CONTROL = /[\u0000-\u0008\u000B\u000E-\u001F\u007F]/u;

/** 把 UTF-8 文本的 CRLF 和 CR 写成 LF，返回发生变化的相对路径。 */
export function normalizeContentLineEndings(dir) {
  const changed = [];
  for (const { name, absolute } of listPackageFiles(dir)) {
    if (BINARY_ASSET.test(name)) continue;

    const bytes = readFileSync(absolute);
    if (!bytes.includes(0x0d) || !isUtf8(bytes)) continue;

    const text = bytes.toString("utf8");
    if (BINARY_CONTROL.test(text)) continue;

    writeFileSync(absolute, text.replace(/\r\n?/g, "\n"));
    changed.push(name);
  }
  return changed;
}
