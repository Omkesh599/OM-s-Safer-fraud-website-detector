chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === "complete" && tab.url) {

        let url = tab.url;
        let status = "safe";
        let reasons = [];

        if (url.startsWith("http://")) {
            status = "danger";
            reasons.push("Uses HTTP");
        }

        if (url.includes("login") || url.includes("verify") || url.includes("secure")) {
            status = "suspicious";
            reasons.push("Suspicious keywords");
        }

        if (url.length > 100) {
            status = "suspicious";
            reasons.push("Long URL");
        }

        chrome.tabs.sendMessage(tabId, {
            status: status,
            reasons: reasons
        });
    }
});