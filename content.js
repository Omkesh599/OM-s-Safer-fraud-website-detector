chrome.runtime.onMessage.addListener((message) => {
    showIndicator(message.status, message.reasons);
});

function showIndicator(status, reasons) {

    // Remove old indicator if exists
    let old = document.getElementById("fraud-indicator");
    if (old) old.remove();

    const div = document.createElement("div");
    div.id = "fraud-indicator";

    let color = "green";
    let text = "Safe";

    if (status === "danger") {
        color = "red";
        text = "Danger";
    } else if (status === "suspicious") {
        color = "orange";
        text = "Suspicious";
    }

    div.innerHTML = `
        <strong>${text}</strong><br>
        <small>${reasons.join(", ")}</small>
    `;

    div.style.position = "fixed";
    div.style.bottom = "20px";
    div.style.right = "20px";
    div.style.background = color;
    div.style.color = "white";
    div.style.padding = "10px";
    div.style.borderRadius = "8px";
    div.style.fontSize = "14px";
    div.style.zIndex = "9999";
    div.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";

    document.body.appendChild(div);
}