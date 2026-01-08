let siteSignals = {};
const API_BASE_URL = "trustlens-api-production.up.railway.app";

// Listen for messages
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {

  // ✅ ONLY content scripts send SITE_SIGNALS
  if (msg.type === "SITE_SIGNALS") {
    if (!sender.tab?.id) return; // safety guard
    siteSignals[sender.tab.id] = msg.data;
    return;
  }

  // ✅ Popup sends SCAN_SITE and provides tabId explicitly
  if (msg.type === "SCAN_SITE") {
    const payload = {
      url: msg.url,
      ...(siteSignals[msg.tabId] || {})
    };

    fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => sendResponse(data))
      .catch(() => sendResponse({ error: "API call failed" }));

    return true; // keep message channel open
  }
});
