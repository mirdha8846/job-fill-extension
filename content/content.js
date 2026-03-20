// ============ MAIN CONTENT SCRIPT (Global) ============
// Depends on: StorageAPI, FormDetector, FormFiller, debounce (all loaded before this)

(function () {
    // Guard against double-injection
    if (window.__jobAutoFillLoaded) return;
    window.__jobAutoFillLoaded = true;

    let detectedFields = [];
    let floatingBtn = null;

    // ---------- DOM Scanning ----------
    function scanDOM() {
        try {
            detectedFields = FormDetector.scan();
            if (detectedFields.length > 0) {
                showFloatingButton();
            } else {
                hideFloatingButton();
            }
        } catch (e) {
            console.warn("JobAutoFill scan error:", e);
            detectedFields = [];
        }
    }

    // ---------- Fill Logic ----------
    async function performFill(selectedKeys) {
        try {
            const profileData = await StorageAPI.get(null);
            if (!profileData || Object.keys(profileData).length === 0) {
                showToast("⚠️ Set up your profile first!");
                return 0;
            }

            let fieldsToFill = detectedFields;
            if (selectedKeys && selectedKeys.length > 0) {
                fieldsToFill = detectedFields.filter(function (f) {
                    return selectedKeys.indexOf(f.mappedKey) !== -1;
                });
            }

            const count = await FormFiller.fill(fieldsToFill, profileData);
            showToast("✅ Filled " + count + " fields");
            return count;
        } catch (e) {
            console.error("JobAutoFill fill error:", e);
            showToast("❌ Fill failed");
            return 0;
        }
    }

    // ---------- Serializable for popup ----------
    function getSerializableFields() {
        return detectedFields.map(function (f, i) {
            return {
                id: i,
                mappedKey: f.mappedKey,
                confidence: f.confidence,
                context: (f.context || "").substring(0, 50)
            };
        });
    }

    // ---------- Floating Button ----------
    function showFloatingButton() {
        if (!floatingBtn) {
            floatingBtn = document.createElement('button');
            floatingBtn.className = 'jaf-floating-btn';
            floatingBtn.textContent = '\u{1F680} Auto-fill available';
            floatingBtn.addEventListener('click', function () {
                performFill();
            });
            document.body.appendChild(floatingBtn);
        }
        floatingBtn.style.display = 'flex';
    }

    function hideFloatingButton() {
        if (floatingBtn) floatingBtn.style.display = 'none';
    }

    // ---------- Toast ----------
    function showToast(message) {
        var existing = document.querySelector('.jaf-toast');
        if (existing) existing.remove();

        var toast = document.createElement('div');
        toast.className = 'jaf-toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        requestAnimationFrame(function () {
            toast.classList.add('show');
        });
        setTimeout(function () {
            toast.classList.remove('show');
            setTimeout(function () { toast.remove(); }, 300);
        }, 3000);
    }

    // ---------- Message Listener (from popup) ----------
    chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
        try {
            if (request.action === "scan") {
                scanDOM();
                sendResponse({ fields: getSerializableFields() });
                return false;
            } else if (request.action === "fill") {
                performFill(request.selectedKeys).then(function (count) {
                    sendResponse({ success: true, count: count });
                });
                return true; // keep channel open for async
            }
        } catch (e) {
            console.error("JobAutoFill message handler error:", e);
            sendResponse({ fields: [], error: e.message });
            return false;
        }
    });

    // ---------- MutationObserver for SPAs ----------
    if (document.body) {
        var debouncedScan = debounce(scanDOM, 2000);
        var observer = new MutationObserver(debouncedScan);
        observer.observe(document.body, { childList: true, subtree: true });
    }

    // ---------- Initial scan (delayed slightly for SPAs) ----------
    setTimeout(scanDOM, 500);

    console.log("JobAutoFill Pro loaded on: " + window.location.hostname);
})();
