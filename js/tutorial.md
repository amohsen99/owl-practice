# JavaScript Tutorial: The Fundamentals

This guide covers the core concepts of JavaScript for teaching and learning.

## 1. Where to Write JavaScript?

### Internal JavaScript
You can write JavaScript directly inside an HTML file using the `<script>` tag.
- **Where?** Usually at the end of the `<body>` tag so it doesn't block HTML rendering.
- **Why?** Good for quick tests or small scripts unique to one page.

### External JavaScript
The preferred way is to write JS in a separate `.js` file and link it.
- **Syntax:** `<script src="filename.js"></script>`
- **Why?** Better organization, reusability across multiple pages, and browser caching.

---

## 2. Core Global Objects

### `window`
The "Big Boss". It represents the whole browser window. Everything in JS (functions, variables) lives inside `window`.
- **Use case:** Setting timeouts, getting screen size, or navigating to a new URL.

### `document`
The "Manager of the Webpage". It represents the HTML content inside the window.
- **Use case:** Changing text, adding elements, or listening for clicks.

### `console`
The "Debugger/Logger". It’s used to print messages to the browser's developer tools.
- **Use case:** Checking variable values or identifying where code broke.

> [!TIP]
> **Why use `window` if we have `document`?**
> Use `window` for things related to the **browser** (scrolling, timers). Use `document` for things related to the **content** (text, buttons).

---

## 3. Selecting Elements: `querySelector`

The `querySelector` method is the most powerful way to find elements. It uses CSS-like selectors.
- `document.querySelector("#id")` -> Selects by ID.
- `document.querySelector(".class")` -> Selects by Class.
- `document.querySelector("h1")` -> Selects by Tag name.

---

## 4. Automatic Semicolon Insertion (ASI)

JS is "smart" and tries to add semicolons for you if you forget them.
- **The Risk:** Sometimes it guesses wrong, leading to strange bugs.
- **Best Practice:** Always add them manually to avoid ambiguity!

---

## 5. Finding Errors

1.  **Browser Console:** Press `F12` or `Ctrl+Shift+I` to see error messages.
2.  **`debugger;` statement:** Put this in your code to pause execution and inspect variables.
3.  **`console.log()`:** Print messages at different steps to see where the logic fails.

---

## 6. Variables and Data Types

### Types of Information
-   **Primitives (Value types):** `String`, `Number`, `Boolean`, `null`, `undefined`, `Symbol`.
    -   *Fact:* They are **immutable** (the value itself cannot change; you can only replace the variable with a new value).
-   **Non-Primitives (Reference types):** `Object`, `Array`, `Function`.
    -   *Fact:* They are **mutable** (you can change parts of them without replacing the whole thing).

### `null` vs `undefined`
-   `undefined`: A variable that was declared but hasn't been given a value yet. ("I don't know yet").
-   `null`: An intentional absence of value. ("I explicitly say this is empty").

### `typeof` operator
Use it to check what kind of data you are dealing with: `typeof "Hello"` returns `"string"`.

### `var`, `let`, and `const`
| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Scope** | Function-scoped | Block-scoped | Block-scoped |
| **Re-assignment** | Yes | Yes | No |
| **Why keep `var`?** | Legacy code. Modern JS uses `let`/`const` almost exclusively. |

---

## 7. Strings and Backticks

### Old Way (Concatenation)
`"Hello " + name + "!"` (Messy with many variables).

### New Way (Template Literals)
`` `Hello ${name}!` `` (Uses backticks, easy to read, supports multiple lines).
