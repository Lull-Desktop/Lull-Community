import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { normalizeContentLineEndings } from "../scripts/lib/line-endings.mjs";

test("将内容文本的混合换行写为 LF，并保留二进制资产", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "lull-line-endings-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  writeFileSync(join(dir, "LICENSE"), "\uFEFF许可\r\n第二行\r末行");
  writeFileSync(join(dir, "index.html"), "<!doctype html>\n");

  const assets = {
    "preview.webp": Buffer.from("RIFF\r\nWEBP"),
    "model": Buffer.from([0x00, 0x0d, 0x0a]),
    "data": Buffer.from([0xff, 0x0d, 0x0a]),
  };
  for (const [name, bytes] of Object.entries(assets)) writeFileSync(join(dir, name), bytes);

  assert.deepEqual(normalizeContentLineEndings(dir), ["LICENSE"]);
  assert.equal(readFileSync(join(dir, "LICENSE"), "utf8"), "\uFEFF许可\n第二行\n末行");
  assert.equal(readFileSync(join(dir, "index.html"), "utf8"), "<!doctype html>\n");
  for (const [name, bytes] of Object.entries(assets)) assert.deepEqual(readFileSync(join(dir, name)), bytes);
  assert.deepEqual(normalizeContentLineEndings(dir), []);
});
