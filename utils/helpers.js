// ============ HELPERS (Global) ============

function levenshteinDistance(s, t) {
    if (!s.length) return t.length;
    if (!t.length) return s.length;
    const arr = [];
    for (let i = 0; i <= t.length; i++) {
        arr[i] = [i];
        for (let j = 1; j <= s.length; j++) {
            arr[i][j] = i === 0 ? j : Math.min(
                arr[i - 1][j] + 1,
                arr[i][j - 1] + 1,
                arr[i - 1][j - 1] + (s[j - 1] === t[i - 1] ? 0 : 1)
            );
        }
    }
    return arr[t.length][s.length];
}

function normalizeText(text) {
    if (!text) return "";
    return text.toString().toLowerCase()
               .replace(/[\n\r_\-\.]/g, ' ')
               .replace(/\s+/g, ' ')
               .trim();
}

function calculateMatchConfidence(s1, s2) {
    const a = normalizeText(s1);
    const b = normalizeText(s2);
    if (a === b) return 100;
    if (a.includes(b) || b.includes(a)) return 90;
    const distance = levenshteinDistance(a, b);
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 0;
    return Math.max(0, 100 - (distance / maxLen) * 100);
}

function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

function getCleanText(element) {
    if (!element) return "";
    let text = element.innerText || element.textContent || "";
    return text.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, ' ').trim();
}
