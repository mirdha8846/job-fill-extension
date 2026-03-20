document.addEventListener('DOMContentLoaded', () => {
    const scanBtn = document.getElementById('scanBtn');
    const fillBtn = document.getElementById('fillBtn');
    const openOptionsBtn = document.getElementById('openOptions');

    const loadingEl = document.getElementById('loading');
    const resultsEl = document.getElementById('results');
    const emptyStateEl = document.getElementById('empty-state');
    const errorStateEl = document.getElementById('error-state');
    const fieldsList = document.getElementById('fieldsList');
    const fieldCount = document.getElementById('fieldCount');

    let currentFields = [];

    openOptionsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        chrome.runtime.openOptionsPage();
    });

    // Inject all content scripts manually as a fallback
    async function injectContentScripts(tabId) {
        try {
            await chrome.scripting.executeScript({
                target: { tabId: tabId },
                files: [
                    'utils/helpers.js',
                    'utils/storage.js',
                    'utils/fieldMappings.js',
                    'content/detector.js',
                    'content/filler.js',
                    'content/content.js'
                ]
            });
        } catch (err) {
            console.warn("Injection failed:", err);
        }
    }

    // Send message with retry
    async function sendMessageWithRetry(tabId, message) {
        // Try direct message first
        try {
            const response = await chrome.tabs.sendMessage(tabId, message);
            if (response) return response;
        } catch (e) {
            // Content script not there yet
        }

        // Fallback: inject all scripts then retry
        await injectContentScripts(tabId);
        // Wait for scripts to initialize
        await new Promise(r => setTimeout(r, 800));

        try {
            const response = await chrome.tabs.sendMessage(tabId, message);
            return response;
        } catch (e) {
            console.error("Message failed after injection:", e);
            return null;
        }
    }

    scanBtn.addEventListener('click', async () => {
        scanBtn.disabled = true;
        resultsEl.classList.add('hidden');
        emptyStateEl.classList.add('hidden');
        errorStateEl.classList.add('hidden');
        loadingEl.classList.remove('hidden');

        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            if (!tab || !tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://') || tab.url.startsWith('https://chrome.google.com/webstore')) {
                throw new Error("Cannot access this page.");
            }

            const response = await sendMessageWithRetry(tab.id, { action: "scan" });

            loadingEl.classList.add('hidden');

            if (response && response.fields && response.fields.length > 0) {
                currentFields = response.fields;
                fieldCount.textContent = currentFields.length;
                renderFields(currentFields);
                resultsEl.classList.remove('hidden');
            } else {
                emptyStateEl.classList.remove('hidden');
            }
        } catch (error) {
            console.error("Scan error:", error);
            loadingEl.classList.add('hidden');
            errorStateEl.classList.remove('hidden');
        } finally {
            scanBtn.disabled = false;
        }
    });

    function renderFields(fields) {
        fieldsList.innerHTML = '';
        fields.forEach(field => {
            const li = document.createElement('li');
            li.className = 'field-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = true;
            checkbox.dataset.key = field.mappedKey;

            const confClass = field.confidence > 85 ? 'confidence-high' : 'confidence-med';

            const infoDiv = document.createElement('div');
            infoDiv.className = 'field-item-info';
            infoDiv.innerHTML =
                '<div class="field-mapped">' +
                    field.mappedKey +
                    ' <span class="confidence-badge ' + confClass + '">' + Math.round(field.confidence) + '% match</span>' +
                '</div>' +
                '<div class="field-context">' + field.context + '</div>';

            li.appendChild(checkbox);
            li.appendChild(infoDiv);
            fieldsList.appendChild(li);
        });
    }

    fillBtn.addEventListener('click', async () => {
        const checkboxes = fieldsList.querySelectorAll('input[type="checkbox"]:checked');
        const selectedKeys = Array.from(checkboxes).map(cb => cb.dataset.key);
        if (selectedKeys.length === 0) return;

        fillBtn.disabled = true;
        fillBtn.textContent = 'Filling...';

        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            const response = await sendMessageWithRetry(tab.id, {
                action: "fill",
                selectedKeys: selectedKeys
            });

            if (response && response.success) {
                fillBtn.textContent = '✅ Filled ' + response.count;
                setTimeout(() => window.close(), 1500);
            } else {
                fillBtn.textContent = '⚠️ No response';
            }
        } catch (error) {
            console.error(error);
            fillBtn.textContent = 'Error';
        } finally {
            setTimeout(() => {
                fillBtn.disabled = false;
                fillBtn.textContent = 'Fill Selected';
            }, 2000);
        }
    });
});
