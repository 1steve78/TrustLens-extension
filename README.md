
# TrustLens Chrome Extension 🔍🛡️

TrustLens is an AI-powered Chrome extension that analyzes websites for
phishing and security risks using a backend API.

This repository is intended for **developers and early users**.

---

## 🚀 How to Use

### 1️⃣ Clone or download the repository

```bash
git clone https://github.com/your-username/trustlens-extension.git
````

Or click **Code → Download ZIP** on GitHub.

---

### 2️⃣ Load the extension in Chrome

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the `trustlens-extension` folder

---

### 3️⃣ Backend API

TrustLens requires a running backend API.

Default API endpoint:

```
https://YOUR-DEPLOYED-API-URL
```

If you are running your own API, update `background.js`:

```js
const API_BASE_URL = "http://localhost:8000";
```

---

## 🔐 Security & Privacy

* No API keys are stored in the extension
* No browsing history is saved
* All analysis happens via a secure backend API

---

## ⚠️ Notes

* This extension is not yet published on the Chrome Web Store
* Developer mode must remain enabled
* Best suited for technical users

---

## 📄 License

MIT License
