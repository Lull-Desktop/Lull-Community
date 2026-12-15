import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import { loadContent } from "../scripts/validate-content.mjs";

test("内容校验遵循场景音频能力与宿主 API 约束", (t) => {
  const root = mkdtempSync(join(tmpdir(), "lull-scene-audio-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const slug = "audio-demo";
  const itemDir = join(root, "content", "scenes", slug);
  const bundle = join(itemDir, "package");
  const catalogPath = join(bundle, "catalog.json");
  const scene = {
    schemaVersion: 1,
    type: "scene",
    id: "test.audio-demo",
    name: "音频场景",
    version: "1.0.0",
    license: "MIT",
    entry: "scenes/audio-demo/index.html",
    capabilities: ["wallpaper.viewport", "wallpaper.script", "wallpaper.audio"],
    compatibility: { hostApi: 5 },
    audio: {
      sources: ["music", "noise", "mix", "master"],
      features: ["level", "bands", "spectrum", "waveform"],
    },
  };

  const entryPath = join(bundle, scene.entry);
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, "<!doctype html><title>Audio scene</title>\n");
  writeFileSync(
    join(itemDir, "item.json"),
    JSON.stringify({ schemaVersion: 1, slug, addedAt: "2026-12-15", tags: ["音频"] }),
  );
  writeFileSync(join(itemDir, "preview.webp"), "");

  function errorsFor(overrides = {}) {
    writeFileSync(catalogPath, JSON.stringify({ schemaVersion: 1, scenes: [{ ...scene, ...overrides }] }));
    const result = loadContent({ root, digestPolicy: "skip" });
    return result.problems.filter((problem) => problem.level === "error").map((problem) => problem.message);
  }

  assert.deepEqual(errorsFor(), []);
  assert.deepEqual(errorsFor({ audio: undefined }), []);
  assert.deepEqual(errorsFor({ audio: { sources: ["music"] } }), []);

  const rejected = [
    [{ capabilities: ["wallpaper.viewport", "wallpaper.script"] }, /声明 audio 时必须同时声明 wallpaper\.audio/],
    [{ capabilities: ["wallpaper.viewport", "wallpaper.audio"] }, /必须同时申请 wallpaper\.script/],
    [{ compatibility: undefined }, /wallpaper\.audio 需要 compatibility\.hostApi >= 5/],
    [{ compatibility: { hostApi: 4 } }, /wallpaper\.audio 需要 compatibility\.hostApi >= 5/],
    [{ audio: { sources: ["microphone"] } }, /audio\.sources\.0/],
    [{ audio: { sources: ["music", "music"] } }, /audio\.sources/],
    [{ audio: { features: [] } }, /audio\.features/],
    [{ audio: { features: ["pcm"] } }, /audio\.features\.0/],
    [{ audio: { rate: 20 } }, /存在未定义字段 rate/],
  ];

  for (const [overrides, expected] of rejected) {
    const errors = errorsFor(overrides);
    assert.equal(errors.length, 1, JSON.stringify({ overrides, errors }));
    assert.match(errors[0], expected);
  }
});
