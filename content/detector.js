// ============ FORM DETECTOR (Global) ============
// Depends on: FIELD_MAPPINGS, calculateMatchConfidence, getCleanText (from helpers.js)

const FormDetector = {
    minConfidence: 70,

    scan() {
        const inputs = document.querySelectorAll(
            'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]), select, textarea'
        );
        const detectedFields = [];

        inputs.forEach(input => {
            // Skip fields that are hidden or disabled
            if (input.disabled || input.offsetParent === null) return;

            const contextText = this.getFieldContext(input);
            const match = this.matchField(contextText, input);

            if (match) {
                detectedFields.push({
                    element: input,
                    mappedKey: match.storageKey,
                    confidence: match.confidence,
                    context: contextText
                });
            }
        });

        return detectedFields;
    },

    getFieldContext(input) {
        const parts = [];

        // placeholder
        if (input.placeholder) parts.push(input.placeholder);

        // aria-label
        const aria = input.getAttribute('aria-label');
        if (aria) parts.push(aria);

        // name / id
        if (input.name) parts.push(input.name);
        if (input.id) parts.push(input.id);

        // associated <label for="">
        if (input.id) {
            const label = document.querySelector('label[for="' + input.id + '"]');
            if (label) parts.push(getCleanText(label));
        }

        // wrapping <label>
        const wrap = input.closest('label');
        if (wrap) parts.push(getCleanText(wrap));

        // previous sibling text (common pattern)
        const prev = input.previousElementSibling;
        if (prev && prev.textContent && prev.textContent.length < 120) {
            parts.push(getCleanText(prev));
        }

        // parent div text (for Google Forms etc.)
        const parent = input.closest('div');
        if (parent) {
            const heading = parent.querySelector('h2, h3, h4, span, legend');
            if (heading && heading.textContent.length < 120) {
                parts.push(getCleanText(heading));
            }
        }

        // Google Forms specific
        const gRoot = input.closest('[data-params], .freebirdFormviewerComponentsQuestionBaseRoot');
        if (gRoot) {
            const gTitle = gRoot.querySelector('.freebirdFormviewerComponentsQuestionBaseTitle, [role="heading"]');
            if (gTitle) parts.push(getCleanText(gTitle));
        }

        return parts.join(' ');
    },

    matchField(contextText, input) {
        if (!contextText) return null;
        const normalizedContext = normalizeText(contextText);

        let bestMatch = null;
        let highestScore = 0;

        for (const key in FIELD_MAPPINGS) {
            const mapping = FIELD_MAPPINGS[key];

            for (let i = 0; i < mapping.keywords.length; i++) {
                const keyword = mapping.keywords[i];

                // Fast exact-substring check first (avoids expensive Levenshtein)
                if (normalizedContext.includes(keyword)) {
                    const score = 95;
                    if (score > highestScore) {
                        highestScore = score;
                        bestMatch = mapping;
                    }
                    break; // No need to check more keywords for this mapping
                }

                // Levenshtein only for short context (performance guard)
                if (normalizedContext.length < 200) {
                    const score = calculateMatchConfidence(keyword, normalizedContext);
                    if (score > highestScore && score >= this.minConfidence) {
                        highestScore = score;
                        bestMatch = mapping;
                    }
                }
            }
        }

        return bestMatch ? { ...bestMatch, confidence: highestScore } : null;
    }
};
