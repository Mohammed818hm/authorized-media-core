const BLOCKED_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"]);

function toUrl(value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new TypeError("url must be a valid absolute URL");
  }
  if (!/^https?:$/.test(parsed.protocol)) {
    throw new TypeError("url must use http or https");
  }
  const host = parsed.hostname.toLowerCase();
  if (BLOCKED_HOSTS.has(host) || [...BLOCKED_HOSTS].some((item) => host.endsWith(`.${item}`))) {
    throw new Error("YouTube URLs are intentionally unsupported; provide an authorized direct media URL");
  }
  return parsed;
}

function positiveInteger(value, fallback, max) {
  const number = Number.isInteger(value) ? value : fallback;
  if (number < 1 || number > max) throw new RangeError(`value must be between 1 and ${max}`);
  return number;
}

async function requestMetadata(url, fetchImpl) {
  const head = await fetchImpl(url, { method: "HEAD", redirect: "follow" });
  if (!head.ok) throw new Error(`metadata request failed with HTTP ${head.status}`);
  const length = Number(head.headers.get("content-length"));
  return {
    totalBytes: Number.isFinite(length) && length > 0 ? length : null,
    acceptsRanges: (head.headers.get("accept-ranges") || "").toLowerCase().includes("bytes"),
    contentType: head.headers.get("content-type") || "application/octet-stream",
    etag: head.headers.get("etag") || null,
    lastModified: head.headers.get("last-modified") || null
  };
}

async function requestPart(url, start, end, validators, fetchImpl, signal) {
  const headers = { Range: `bytes=${start}-${end}` };
  if (validators.etag) headers["If-Range"] = validators.etag;
  else if (validators.lastModified) headers["If-Range"] = validators.lastModified;
  const response = await fetchImpl(url, { headers, redirect: "follow", signal });
  if (response.status !== 206) {
    throw new Error(`server did not honor range ${start}-${end} (HTTP ${response.status})`);
  }
  return new Uint8Array(await response.arrayBuffer());
}

/**
 * Inspect a directly hosted file. This function deliberately refuses YouTube URLs.
 */
export async function probe(url, options = {}) {
  const parsed = toUrl(url);
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new Error("fetch is required");
  return { url: parsed.href, ...(await requestMetadata(parsed.href, fetchImpl)) };
}

/**
 * Download an authorized direct media URL as a Blob using HTTP range requests when available.
 */
export async function download(url, options = {}) {
  const parsed = toUrl(url);
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new Error("fetch is required");
  const parts = positiveInteger(options.parts, 4, 30);
  const concurrency = positiveInteger(options.concurrency, 4, 8);
  const signal = options.signal;
  const onProgress = typeof options.onProgress === "function" ? options.onProgress : () => {};
  const metadata = await requestMetadata(parsed.href, fetchImpl);

  if (parts === 1 || !metadata.acceptsRanges || !metadata.totalBytes) {
    const response = await fetchImpl(parsed.href, { signal, redirect: "follow" });
    if (!response.ok) throw new Error(`download failed with HTTP ${response.status}`);
    const blob = await response.blob();
    onProgress({ completedBytes: blob.size, totalBytes: blob.size, parts: 1 });
    return { blob, parts: 1, ranged: false, metadata };
  }

  const count = Math.min(parts, metadata.totalBytes);
  const chunks = new Array(count);
  let cursor = 0;
  let completedBytes = 0;
  const worker = async () => {
    while (true) {
      const index = cursor++;
      if (index >= count) return;
      const start = Math.floor(index * metadata.totalBytes / count);
      const end = Math.floor((index + 1) * metadata.totalBytes / count) - 1;
      chunks[index] = await requestPart(parsed.href, start, end, metadata, fetchImpl, signal);
      completedBytes += chunks[index].byteLength;
      onProgress({ completedBytes, totalBytes: metadata.totalBytes, parts: count, completedParts: chunks.filter(Boolean).length });
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, count) }, worker));
  const blob = new Blob(chunks, { type: metadata.contentType });
  return { blob, parts: count, ranged: true, metadata };
}

export { BLOCKED_HOSTS };
