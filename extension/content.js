(() => {
  const BUTTON_ID = "authorized-media-download-button";
  const SELECTORS = [
    "#top-level-buttons-computed",
    "ytd-watch-metadata #top-level-buttons-computed",
    "ytd-video-owner-renderer"
  ];

  function openExtension() {
    chrome.runtime.sendMessage({ type: "OPEN_MANAGER", pageUrl: window.location.href }, (result) => {
      if (chrome.runtime.lastError || !result?.ok) {
        const message = result?.error || chrome.runtime.lastError?.message || "تعذر فتح مدير التنزيل.";
        window.alert(message);
      }
    });
  }

  function createButton() {
    if (document.getElementById(BUTTON_ID)) return;
    const target = SELECTORS.map((selector) => document.querySelector(selector)).find(Boolean);
    if (!target) return;
    const button = document.createElement("button");
    button.id = BUTTON_ID;
    button.type = "button";
    button.textContent = "تنزيل مصرح";
    button.title = "فتح أداة تنزيل الملفات المصرح بها فقط";
    button.addEventListener("click", openExtension);
    target.appendChild(button);
  }

  const observer = new MutationObserver(createButton);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  createButton();
})();
