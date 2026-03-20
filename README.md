# JobAutoFill Pro 🚀

A powerful, privacy-first Chrome/Brave extension that automates repetitive data entry tasks while applying for jobs across any website (Google Forms, LinkedIn, Indeed, Greenhouse, Lever, Workday, etc.).

## 🌟 Features
- **Smart Form Detection:** Automatically identifies and maps over 50+ common job application fields (Personal, Professional, Education).
- **Fuzzy Matching:** Uses Levenshtein distance algorithms to accurately fill dropdowns and custom questions even when the text doesn't match perfectly.
- **Privacy First:** 100% of your data is stored locally in your browser (`chrome.storage.local`). No analytics, no cloud sync, your data never leaves your device.
- **Visual Feedback:** Glowing green highlights and temporary toasts confirm successful data injection, while yellow highlights indicate uncertain matches calling for review.
- **JSON Import/Export:** Easily backup or transfer your master profile across devices.

## 📦 Installation
Since this extension is not currently on the Chrome Web Store, you can install it manually:

1. Download or clone this repository to your computer.
2. Open Google Chrome or Brave.
3. Navigate to `chrome://extensions/`.
4. Toggle **Developer mode** in the top right corner.
5. Click **Load unpacked** in the top left corner.
6. Select the `JobAutoFill-Pro` directory.

## ⚙️ How to Use
### 1. Set Up Your Master Profile
- Click the JobAutoFill Pro icon in your browser toolbar.
- Click **"Open Profile Settings"** at the bottom of the popup.
- Fill out all your categories: Personal, Professional, and Custom Templates (like your generic Cover Letter).
- Click **Save All Settings**.

### 2. Auto-Fill a Job Application
- Go to any career page or form (e.g., a Greenhouse application).
- You will see a small floating "🚀 Auto-fill available" button safely out of the way on the bottom right.
- Click the extension icon in your toolbar, and click **Scan Page**.
- Review the list of detected fields and their confidence scores. Uncheck any you want to leave blank.
- Click **Fill Selected**.

## 🏗️ Architecture
- **Popup UI:** Sleek frontend for triggering manual overrides built with vanilla HTML/CSS.
- **Options UI:** Tab-based master data form. 
- **Content Scripts (`detector.js`, `filler.js`):** The core intelligence traversing the DOM, normalizing field labels, and intelligently dispatching React-compatible `input`/`change` events.
