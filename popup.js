const urlText = document.getElementById("url");
const scoreText = document.getElementById("score");
const statusText = document.getElementById("status");
const scanBtn = document.getElementById("scanBtn");

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  urlText.textContent = tab.url;

  scanBtn.addEventListener("click", () => {
    statusText.textContent = "Scanning...";

    chrome.runtime.sendMessage(
      {
        type: "SCAN_SITE",
        url: tab.url,
        tabId: tab.id
      },
      (response) => {
        if (response?.error) {
          statusText.textContent = "Scan failed ❌";
          return;
        }

        scoreText.textContent = `Trust Score: ${response.score}`;
        statusText.textContent = response.message || "Scan complete ✅";
      }
    );
  });
});
