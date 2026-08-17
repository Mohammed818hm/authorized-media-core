import test from "node:test";
import assert from "node:assert/strict";
import { download, probe } from "../src/index.js";

function mockFetch() {
  const data = new TextEncoder().encode("0123456789abcdef");
  return async (url, options = {}) => {
    const headers = new Headers({
      "content-length": String(data.length),
      "accept-ranges": "bytes",
      "content-type": "video/mp4",
      etag: "\"test-v1\""
    });
    if (options.method === "HEAD") return new Response(null, { status: 200, headers });
    const range = options.headers?.Range || options.headers?.range;
    const match = /^bytes=(\d+)-(\d+)$/.exec(range || "");
    if (!match) return new Response(data, { status: 200, headers });
    const start = Number(match[1]);
    const end = Number(match[2]);
    return new Response(data.slice(start, end + 1), { status: 206, headers: new Headers({ ...Object.fromEntries(headers), "content-range": `bytes ${start}-${end}/${data.length}` }) });
  };
}

test("rejects YouTube URLs", async () => {
  await assert.rejects(() => probe("https://www.youtube.com/watch?v=abc", { fetchImpl: mockFetch() }), /YouTube URLs/);
});

test("rejects invalid protocols", async () => {
  await assert.rejects(() => probe("file:///tmp/video.mp4", { fetchImpl: mockFetch() }), /http or https/);
});

test("downloads a ranged direct file and reports progress", async () => {
  const progress = [];
  const result = await download("https://media.example.test/video.mp4", {
    parts: 4,
    concurrency: 2,
    fetchImpl: mockFetch(),
    onProgress: (event) => progress.push(event)
  });
  assert.equal(result.ranged, true);
  assert.equal(result.parts, 4);
  assert.equal(await result.blob.text(), "0123456789abcdef");
  assert.equal(progress.at(-1).completedBytes, 16);
});

test("enforces the maximum part count", async () => {
  await assert.rejects(() => download("https://media.example.test/a", { parts: 31, fetchImpl: mockFetch() }), /between 1 and 30/);
});
