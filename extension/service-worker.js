const YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];

function isYouTubeUrl(value) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return YOUTUBE_HOSTS.some((item) => host === item || host.endsWith(`.${item}`));
  } catch {
    return false;
  }
}

function safeFilename(name) {
  return (name || "authorized-media").replace(/[\\/:*?"<>|]+/g, "_").slice(0, 160);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "OPEN_MANAGER") {
    const sourceUrl = typeof message.pageUrl === "string" ? message.pageUrl : "";
    const managerUrl = `${chrome.runtime.getURL("popup.html")}?source=${encodeURIComponent(sourceUrl)}`;
    chrome.windows.create({
      url: managerUrl,
      type: "popup",
      width: 420,
      height: 760,
      focused: true
    }).then((windowInfo) => sendResponse({ ok: true, windowId: windowInfo.id }))
      .catch((error) => sendResponse({ ok: false, error: error?.message || "تعذر فتح مدير التنزيل." }));
    return true;
  }

  if (message?.type !== "START_DIRECT_DOWNLOAD") return;

  if (isYouTubeUrl(message.url)) {
    sendResponse({ ok: false, error: "لا يُسمح بتنزيل روابط يوتيوب المباشرة عبر هذه الإضافة." });
    return;
  }

  chrome.downloads.download({
    url: message.url,
    filename: safeFilename(message.filename),
    conflictAction: "uniquify",
    saveAs: Boolean(message.saveAs)
  }).then((downloadId) => {
    sendResponse({ ok: true, downloadId });
  }).catch((error) => {
    sendResponse({ ok: false, error: error?.message || "تعذر بدء التنزيل." });
  });

  return true;
});

chrome.downloads.onChanged.addListener(async (delta) => {
  if (!delta?.id || !delta.state) return;
  const record = {
    id: delta.id,
    state: delta.state.current,
    error: delta.error?.current || null,
    updatedAt: Date.now()
  };
  const stored = await chrome.storage.local.get({ downloadHistory: [] });
  const history = [record, ...stored.downloadHistory.filter((item) => item.id !== delta.id)].slice(0, 100);
  await chrome.storage.local.set({ downloadHistory: history });
});
