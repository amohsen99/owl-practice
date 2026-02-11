This is **Lesson 4: Hello OWL**

It's time to write our first OWL component!
We will build the simplest possible app: one that displays "Hello OWL".

---

## 📂 The Project Structure
Create a new folder (e.g., `01-hello-owl`) and create these files:

```
01-hello-owl/
├── index.html   <-- Entry point
├── app.js       <-- Application logic
└── owl.js       <-- The library file
```
*(Make sure `owl.js` is downloaded as per the previous lesson)*

---

## 1️⃣ The HTML File (`index.html`)

This file does three things:
1.  Loads `owl.js` (the framework).
2.  Creates a container `<div id="root">` where the app will live.
3.  Loads `app.js` (our code).

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hello Owl</title>
    <script src="owl.js"></script>
  </head>
  <body>
    <!-- The App will take over this element -->
    <div id="root"></div>

    <script src="app.js"></script>
  </body>
</html>
```

---

## 2️⃣ The Javascript File (`app.js`)

This is where the magic happens.

```javascript
// 1. Destructure what we need from the global 'owl' object
const { Component, mount, xml } = owl;

// 2. Create the Root Component
class Root extends Component {
  static template = xml`
    <div>
        <h1>Hello OWL! 🦉</h1>
        <p>This is my first component.</p>
    </div>
  `;
}

// 3. Mount the component to the DOM
mount(Root, document.body);
```

### 🧐 Breaking it down logic:

*   **`class Root extends Component`**:
    Every UI part in OWL is a class that inherits from `Component`.

*   **`static template = xml...`**:
    This defines the HTML for this component.
    The `xml` tag helper processes the string and prepares it for the Virtual DOM.
    *Note: It must be a single root element (like the `<div>` wrapping the h1 and p).*

*   **`mount(Root, document.body)`**:
    This tells OWL to start the `Root` component and append it to `document.body`.
    *Better practice:* We usually mount to a specific div, e.g., `document.getElementById("root")`, but creating it on body works too!

---

## 🏃‍♂️ Run It!

1.  Right-click `index.html` → **Open with Live Server**.
2.  You should see "Hello OWL! 🦉" on the screen.

**Congratulations!** You just built a reactive web application (even if it's static for now).

---

## 🐞 Troubleshooting

*   **Blank screen?** Open Console (F12). If you see `owl is not defined`, check if `owl.js` is in the correct folder.
*   **CORS Error?** Make sure you are using **Live Server**, not just opening the file directly.

---

### 🧭 Next Lesson
Static text is boring. Let's make it interactive.
👉 **Lesson 5: Reactivity** — Handling clicks and updating data.
