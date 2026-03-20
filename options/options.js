document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('profileForm');
    const saveBtn = document.getElementById('saveBtn');
    const saveStatus = document.getElementById('saveStatus');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const exportBtn = document.getElementById('exportBtn');
    const importBtn = document.getElementById('importBtn');
    const importFile = document.getElementById('importFile');
    const clearBtn = document.getElementById('clearBtn');

    // Inline storage helper (options page runs in its own context)
    const Storage = {
        get: (key) => new Promise(r => chrome.storage.local.get(key ? [key] : null, res => r(key ? res[key] : res))),
        setMultiple: (obj) => new Promise(r => chrome.storage.local.set(obj, r)),
        clear: () => new Promise(r => chrome.storage.local.clear(r))
    };

    // Load existing data and populate
    const data = await Storage.get(null) || {};
    Object.keys(data).forEach(parentKey => {
        if (typeof data[parentKey] === 'object' && data[parentKey] !== null) {
            Object.keys(data[parentKey]).forEach(childKey => {
                const input = form.querySelector('[name="' + parentKey + '.' + childKey + '"]');
                if (input) input.value = data[parentKey][childKey] || '';
            });
        }
    });

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });

    // Save
    saveBtn.addEventListener('click', async () => {
        const formData = new FormData(form);
        const profileData = { personal: {}, education: {}, professional: {}, documents: {} };

        for (const [name, value] of formData.entries()) {
            const [category, key] = name.split('.');
            if (category && key) profileData[category][key] = value;
        }

        await Storage.setMultiple(profileData);
        saveStatus.textContent = '✅ Saved successfully!';
        setTimeout(() => saveStatus.textContent = '', 3000);
    });

    // Export
    exportBtn.addEventListener('click', async () => {
        const d = await Storage.get(null);
        const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'jobautofill-profile.json';
        a.click();
        URL.revokeObjectURL(a.href);
    });

    // Import
    importBtn.addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                await Storage.setMultiple(JSON.parse(evt.target.result));
                alert('Profile imported! Page will reload.');
                window.location.reload();
            } catch (err) { alert('Invalid JSON file.'); }
        };
        reader.readAsText(file);
    });

    // Clear
    clearBtn.addEventListener('click', async () => {
        if (confirm('Sure you want to clear all data?')) {
            await Storage.clear();
            form.reset();
            alert('Data cleared.');
        }
    });
});
