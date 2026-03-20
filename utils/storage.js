// ============ STORAGE API (Global) ============

const StorageAPI = {
    async get(key) {
        return new Promise((resolve) => {
            chrome.storage.local.get(key ? [key] : null, (result) => {
                resolve(key ? result[key] : result);
            });
        });
    },
    async set(key, value) {
        return new Promise((resolve) => {
            chrome.storage.local.set({ [key]: value }, resolve);
        });
    },
    async setMultiple(dataObj) {
        return new Promise((resolve) => {
            chrome.storage.local.set(dataObj, resolve);
        });
    },
    async clear() {
        return new Promise((resolve) => {
            chrome.storage.local.clear(resolve);
        });
    }
};
