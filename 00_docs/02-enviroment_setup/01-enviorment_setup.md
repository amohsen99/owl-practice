This is **Lesson 3: Environment Setup**

Before we write code, we need a proper environment.
Good news: OWL requires very little setup compared to other frameworks!

---

## 🛠️ Tools You Need

### 1. VS Code (Visual Studio Code)
The industry standard editor.
*   **Download:** [code.visualstudio.com](https://code.visualstudio.com/)
*   **Extensions Recommended:**
    *   **Live Server** (by Ritwick Dey): This is crucial. It lets you run your HTML files as a local server (http://127.0.0.1:5500) which is often required for certain browser features to work correctly, rather than opening the file directly (`file:///...`).
    *   **Prettier**: For code formatting.
    *   **Odoo OWL** (Optional): There are snippets available, but for learning, typing manually is better.

### 2. Owl DevTools
Odoo provides a browser extension to inspect OWL components (similar to React DevTools).
*   **Chrome/Brave:** [Get it here](https://chrome.google.com/webstore/detail/owl-devtools/ifmhbcnjibaodanopkdgckjoljniedip)
*   **Firefox:** [Get it here](https://addons.mozilla.org/en-US/firefox/addon/owl-devtools/)

**What it does:**
It adds an "Owl" tab to your browser's inspect element panel. You can see the component tree, state, and props in real-time.

---

## 📦 Getting the OWL Library

There are two ways to use OWL in your project:

### Option A: The CDN (Easiest for testing)
You just link to the file on the internet.
```html
<script src="https://owl.odoo.com/lib/owl.js"></script>
```
*   **Pros:** fast, no download needed.
*   **Cons:** requires internet, version might change if not pinned.

### Option B: Local Download (Recommended for this course)
We will download the file and keep it next to our code.
1.  Go to the [Owl GitHub Releases](https://github.com/odoo/owl/releases).
2.  Download `owl.js` (or `owl.min.js`).
3.  Place it in your project folder.

**Folder Structure:**
```
my-owl-project/
├── owl.js         <-- The library
├── index.html     <-- Your page
└── app.js         <-- Your code
```

---

## 🚀 Running Your Project

**❌ Don't do this:**
Double-clicking `index.html` to open it in Chrome.
*Why?* Some browser security rules block Javascript modules or certain features when running from `file://`.

**✅ Do this:**
1.  Open your project folder in VS Code.
2.  Right-click `index.html`.
3.  Select **"Open with Live Server"**.
4.  Your browser will create a local server (e.g., `http://127.0.0.1:5500/index.html`).

---

## 🏁 Summary

| Tool | Purpose |
| :--- | :--- |
| **VS Code** | Code Editor. |
| **Live Server** | Runs your app locally to avoid security errors. |
| **Owl DevTools** | Debugging tool to inspect components. |
| **owl.js** | The library itself. |

---

### 🧭 Next Lesson
Environment ready? Let's write code.
👉 **Lesson 4: Hello OWL** — Your first component.
