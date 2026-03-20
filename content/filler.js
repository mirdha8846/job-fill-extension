// ============ FORM FILLER (Global) ============
// Depends on: calculateMatchConfidence, getCleanText (from helpers.js)

const FormFiller = {
    profileData: {},

    async fill(detectedFields, profileData) {
        this.profileData = profileData;
        let filledCount = 0;

        for (let i = 0; i < detectedFields.length; i++) {
            const field = detectedFields[i];
            const value = this.getValueFromPath(field.mappedKey);

            if (value !== undefined && value !== null && value !== "") {
                const success = this.fillElement(field.element, value);
                if (success) {
                    this.highlightField(field.element, 'success');
                    filledCount++;
                } else {
                    this.highlightField(field.element, 'warning');
                }
            } else {
                this.highlightField(field.element, 'warning');
            }
        }

        return filledCount;
    },

    getValueFromPath(path) {
        return path.split('.').reduce((o, p) => (o ? o[p] : undefined), this.profileData);
    },

    fillElement(element, value) {
        try {
            if (element.tagName === 'SELECT') {
                return this.selectOption(element, value);
            }

            if (element.type === 'checkbox' || element.type === 'radio') {
                const labelText = getCleanText(element.parentElement) || element.value;
                if (calculateMatchConfidence(labelText, value) > 70 || value === 'Yes' || value === element.value) {
                    element.checked = true;
                }
            } else {
                // Standard text / textarea / url / email / tel
                element.focus();
                element.value = value;

                // React-compatible: set native value setter
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                    window.HTMLInputElement.prototype, 'value'
                )?.set || Object.getOwnPropertyDescriptor(
                    window.HTMLTextAreaElement.prototype, 'value'
                )?.set;

                if (nativeInputValueSetter) {
                    nativeInputValueSetter.call(element, value);
                }
            }

            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            element.dispatchEvent(new Event('blur', { bubbles: true }));
            return true;
        } catch (e) {
            console.warn("JobAutoFill fill error:", e);
            return false;
        }
    },

    selectOption(sel, value) {
        let bestOption = null;
        let highestScore = 0;

        for (let i = 0; i < sel.options.length; i++) {
            const opt = sel.options[i];
            const score = calculateMatchConfidence(opt.text, value);
            if (score > highestScore) {
                highestScore = score;
                bestOption = opt;
            }
        }

        if (bestOption && highestScore > 60) {
            sel.value = bestOption.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }
        return false;
    },

    highlightField(element, type) {
        const cls = type === 'success' ? 'jaf-highlight-success' : 'jaf-highlight-warning';
        element.classList.add(cls);
        setTimeout(() => element.classList.remove(cls), 3000);
    }
};
