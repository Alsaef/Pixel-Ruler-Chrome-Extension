let isRulerActive = false;
let highlightDiv = null;
let tooltipDiv = null;

function setupRulerElements() {
    if (!highlightDiv) {
        highlightDiv = document.createElement('div');
        highlightDiv.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            border: 1px solid #1a73e8; /* Google Blue */
            background-color: rgba(26, 115, 232, 0.2); /* Semi-transparent blue */
            pointer-events: none; /* Important: allows clicking through */
            z-index: 99999;
            box-sizing: border-box;
            border-radius: 3px;
        `;
        document.body.appendChild(highlightDiv);
    }

    // Create tooltip div
    if (!tooltipDiv) {
        tooltipDiv = document.createElement('div');
        tooltipDiv.style.cssText = `
            position: absolute;
            background-color: #333;
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-family: monospace;
            z-index: 100000;
            pointer-events: none;
            white-space: nowrap;
            display: none; /* Initially hidden */
        `;
        document.body.appendChild(tooltipDiv);
    }
}

// Function to update highlight and tooltip based on hovered element
function updateMeasurement(event) {
    if (!isRulerActive || !highlightDiv || !tooltipDiv) return;

    const target = event.target;
    if (target === highlightDiv || target === tooltipDiv) return; // Ignore our own elements

    const rect = target.getBoundingClientRect();
    const scrollX = window.scrollX || document.documentElement.scrollLeft;
    const scrollY = window.scrollY || document.documentElement.scrollTop;

    // Update highlight div position and size
    highlightDiv.style.display = 'block';
    highlightDiv.style.left = (rect.left + scrollX) + 'px';
    highlightDiv.style.top = (rect.top + scrollY) + 'px';
    highlightDiv.style.width = rect.width + 'px';
    highlightDiv.style.height = rect.height + 'px';

    // Update tooltip div content and position
    tooltipDiv.innerText = `${Math.round(rect.width)}px × ${Math.round(rect.height)}px`;
    tooltipDiv.style.display = 'block';

    // Position tooltip near the top-right of the element, or below if space is limited
    let tooltipLeft = rect.right + scrollX + 5;
    let tooltipTop = rect.top + scrollY - 5;

    // Adjust if tooltip goes off screen
    if (tooltipLeft + tooltipDiv.offsetWidth > window.innerWidth + scrollX) {
        tooltipLeft = rect.left + scrollX - tooltipDiv.offsetWidth - 5;
    }
    if (tooltipTop < scrollY) {
        tooltipTop = rect.bottom + scrollY + 5;
    }

    tooltipDiv.style.left = tooltipLeft + 'px';
    tooltipDiv.style.top = tooltipTop + 'px';
}

// Function to hide ruler elements
function hideRuler() {
    if (highlightDiv) highlightDiv.style.display = 'none';
    if (tooltipDiv) tooltipDiv.style.display = 'none';
}

// Toggle ruler active state
function toggleRuler() {
    isRulerActive = !isRulerActive;
    if (isRulerActive) {
        setupRulerElements(); // Create divs if not already created
        document.addEventListener('mouseover', updateMeasurement);
        document.addEventListener('mouseout', hideRuler);
        console.log("Pixel Ruler Pro: Active");
    } else {
        document.removeEventListener('mouseover', updateMeasurement);
        document.removeEventListener('mouseout', hideRuler);
        hideRuler(); // Ensure divs are hidden when inactive
        console.log("Pixel Ruler Pro: Inactive");
    }
}

// Listen for messages from the popup script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "toggleRuler") {
        toggleRuler();
    }
});

// Initial setup to ensure divs are created and ready for activation
setupRulerElements();