document.getElementById('toggleRuler').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // content.js inject korbo jokhon button-e click hobe
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
    }, () => {
        // Jodi content script successfully inject hoy, tobe ekta message pathabo
        // jate content script jante pare ruler shuru korte hobe
        chrome.tabs.sendMessage(tab.id, { action: "toggleRuler" });
    });

    // Button text update kora
    const button = document.getElementById('toggleRuler');
    const status = document.getElementById('status');
    if (button.innerText === "Start Measuring") {
        button.innerText = "Stop Measuring";
        status.innerText = "Ruler active. Hover over elements.";
        status.classList.remove('inactive');
        status.classList.add('active');
    } else {
        button.innerText = "Start Measuring";
        status.innerText = "Ruler inactive.";
        status.classList.remove('active');
        status.classList.add('inactive');
    }
});