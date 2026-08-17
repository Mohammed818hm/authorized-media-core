const $ = (id) => document.getElementById(id);
const state = { jobs: new Map() };
const sourceUrl = new URLSearchParams(window.location.search).get("source") || "";
const YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];

function isYouTubeUrl(value) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return YOUTUBE_HOSTS.some((item) => host === item || host.endsWith(`.${item}`));
  } catch { return false; }
}

function fileNameFromUrl(url, index) {
  try {
    const name = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
    return name || `authorized-media-${index + 1}.bin`;
  } catch { return `authorized-media-${index + 1}.bin`; }
}

function setStatus(text, error = false) {
  $("status").textContent = text;
  $("status").className = `status${error ? " error" : ""}`;
}

function drawJob(job) {
  let node = document.querySelector(`[data-job="${job.id}"]`);
  if (!node) {
    node = document.createElement("div");
    node.className = "job";
    node.dataset.job = job.id;
    node.innerHTML = `<div class="job-title"></div><div class="progress"><i></i></div><div class="job-line"><span class="state"></span><span class="percent"></span></div>`;
    $("jobs").prepend(node);
  }
  node.querySelector(".job-title").textContent = job.name;
  node.querySelector(".state").textContent = job.state;
  node.querySelector(".percent").textContent = `${Math.round(job.progress)}%`;
  node.querySelector(".progress > i").style.width = `${job.progress}%`;
}

async function readHeaders(url) {
  const response = await fetch(url, { method: "HEAD", redirect: "follow" });
  if (!response.ok && response.status !== 206) throw new Error(`الخادم أعاد الحالة ${response.status}`);
  const length = Number(response.headers.get("content-length"));
  const acceptsRanges = (response.headers.get("accept-ranges") || "").toLowerCase().includes("bytes");
  return { length, acceptsRanges, type: response.headers.get("content-type") || "application/octet-stream" };
}

async function fetchPart(url, start, end) {
  const response = await fetch(url, { headers: { Range: `bytes=${start}-${end}` }, redirect: "follow" });
  if (response.status !== 206) throw new Error("الخادم لا يدعم الاستجابة الجزئية المطلوبة.");
  return new Uint8Array(await response.arrayBuffer());
}

async function downloadJob(job, parts) {
  if (isYouTubeUrl(job.url)) throw new Error("روابط يوتيوب غير مدعومة؛ استخدم رابط ملف مباشر مصرحًا به.");
  const meta = await readHeaders(job.url);
  if (!Number.isFinite(meta.length) || meta.length <= 0 || !meta.acceptsRanges || parts <= 1) {
    await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type: "START_DIRECT_DOWNLOAD", url: job.url, filename: job.name, saveAs: false }, (result) => {
        const runtimeError = chrome.runtime.lastError;
        if (runtimeError || !result?.ok) reject(new Error(result?.error || runtimeError?.message || "تعذر بدء التنزيل."));
        else resolve(result);
      });
    });
    job.progress = 100;
    job.state = meta.acceptsRanges ? "بدأ التنزيل العادي" : "بدأ التنزيل؛ الخادم لا يدعم التقسيم";
    drawJob(job);
    return;
  }

  const count = Math.min(parts, Math.max(1, Math.ceil(meta.length / (1024 * 1024))));
  const chunks = new Array(count);
  let completed = 0;
  let cursor = 0;
  const workers = Math.min(6, count);
  job.state = `تنزيل ${count} أجزاء`;
  drawJob(job);

  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= count) return;
      const start = Math.floor(index * meta.length / count);
      const end = Math.floor((index + 1) * meta.length / count) - 1;
      chunks[index] = await fetchPart(job.url, start, end);
      completed += 1;
      job.progress = completed / count * 92;
      job.state = `استلام الجزء ${completed}/${count}`;
      drawJob(job);
    }
  }
  await Promise.all(Array.from({ length: workers }, worker));
  const blob = new Blob(chunks, { type: meta.type });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = job.name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
  job.progress = 100;
  job.state = "اكتمل وبدأ الحفظ";
  drawJob(job);
}

async function runQueue(urls, parts, concurrency) {
  let cursor = 0;
  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= urls.length) return;
      const id = `job-${Date.now()}-${index}`;
      const job = { id, url: urls[index], name: fileNameFromUrl(urls[index], index), progress: 0, state: "قيد الفحص" };
      state.jobs.set(id, job);
      drawJob(job);
      try { await downloadJob(job, parts); }
      catch (error) { job.state = error.message || "فشل التنزيل"; job.progress = 0; drawJob(job); }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, worker));
}

let catalogEntries = [];
let activeCatalogFilter = "all";

function openExternal(url) {
  chrome.tabs.create({ url });
}

function authLabel(entry) {
  const auth = entry.authMode || entry.authorizationModel || "مسار مصرح";
  if (auth.startsWith("oauth")) return "OAuth/صلاحية المستخدم";
  if (auth.startsWith("no-developer-key")) return "بدون مفتاح مطور";
  return auth;
}

function renderCatalog() {
  const query = $("catalog-search").value.trim().toLowerCase();
  const filtered = catalogEntries.filter((entry) => {
    const matchesQuery = !query || [entry.name, entry.purpose, entry.notes, entry.type].join(" ").toLowerCase().includes(query);
    const matchesFilter = activeCatalogFilter === "all"
      || (activeCatalogFilter === "download" && entry.videoFileDownload)
      || (activeCatalogFilter === "official" && String(entry.type).includes("official"));
    return matchesQuery && matchesFilter;
  });
  $("catalog-count").textContent = `${filtered.length}/${catalogEntries.length}`;
  const list = $("catalog-list");
  list.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "catalog-empty";
    empty.textContent = "لا توجد نتائج مطابقة.";
    list.appendChild(empty);
    return;
  }
  filtered.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "catalog-card";
    const title = document.createElement("h3");
    title.textContent = entry.name;
    const meta = document.createElement("div");
    meta.className = "catalog-meta";
    const auth = document.createElement("span");
    auth.className = "catalog-tag";
    auth.textContent = authLabel(entry);
    meta.appendChild(auth);
    const download = document.createElement("span");
    download.className = `catalog-tag${entry.videoFileDownload ? " download" : ""}`;
    download.textContent = entry.videoFileDownload ? "ملف مصرح" : "بيانات/أداة";
    meta.appendChild(download);
    const description = document.createElement("p");
    description.textContent = entry.purpose;
    const link = document.createElement("a");
    link.href = entry.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "فتح المصدر الرسمي";
    card.append(title, meta, description, link);
    list.appendChild(card);
  });
}

async function loadCatalog() {
  try {
    const response = await fetch(chrome.runtime.getURL("catalog.json"));
    if (!response.ok) throw new Error("تعذر قراءة الكتالوج المحلي.");
    const data = await response.json();
    catalogEntries = Array.isArray(data.entries) ? data.entries : [];
    renderCatalog();
  } catch (error) {
    $("catalog-count").textContent = "غير متاح";
    setStatus(error.message || "تعذر تحميل الكتالوج.", true);
  }
}

$("catalog-search").addEventListener("input", renderCatalog);
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCatalogFilter = button.dataset.filter;
    renderCatalog();
  });
});

$("copy-current").addEventListener("click", async () => {
  const value = $("urls").value.split(/\r?\n/).map((item) => item.trim()).find(Boolean) || "";
  if (!value) return setStatus("لا يوجد رابط لنسخه.", true);
  try {
    await navigator.clipboard.writeText(value);
    setStatus("تم نسخ الرابط إلى الحافظة.");
  } catch {
    setStatus("تعذر الوصول إلى الحافظة؛ حدّد الرابط وانسخه يدويًا.", true);
  }
});

$("open-studio").addEventListener("click", () => openExternal("https://studio.youtube.com/"));
$("open-takeout").addEventListener("click", () => openExternal("https://takeout.google.com/settings/takeout/custom/youtube"));
loadCatalog();

if (sourceUrl) {
  $("urls").value = sourceUrl;
  if (isYouTubeUrl(sourceUrl)) {
    setStatus("تم نقل رابط صفحة يوتيوب تلقائيًا. هذا الرابط للمرجع فقط؛ أدخل رابط ملف مباشر مصرحًا به للتنزيل.", true);
  } else {
    setStatus("تم نقل الرابط تلقائيًا إلى الحقل.");
  }
}

$("start").addEventListener("click", async () => {
  const urls = $("urls").value.split(/\r?\n/).map((url) => url.trim()).filter(Boolean);
  if (!urls.length) return setStatus("أدخل رابطًا واحدًا على الأقل.", true);
  if (!$("consent").checked) return setStatus("يجب تأكيد ملكية أو تصريح تنزيل الملفات.", true);
  if (urls.some(isYouTubeUrl)) return setStatus("لا تقبل الإضافة روابط يوتيوب؛ استخدم روابط ملفات مباشرة مصرحًا بها.", true);
  $("start").disabled = true;
  setStatus(`بدأت معالجة ${urls.length} ملف/ملفات محلية.`);
  await runQueue(urls, Number($("parts").value), Number($("concurrency").value));
  $("start").disabled = false;
  setStatus("انتهت معالجة قائمة التنزيل.");
});
