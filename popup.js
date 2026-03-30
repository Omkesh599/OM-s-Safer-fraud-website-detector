chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    let url = tabs[0].url;
    let status = document.getElementById("status");

    if (url.startsWith("https://")) {
        status.innerText = "🟢 Safe (Basic Check)";
    } else {
        status.innerText = "🔴 Not Secure (HTTP)";
    }
});