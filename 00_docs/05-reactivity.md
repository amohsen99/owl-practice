This is **Lesson 5: Reactivity in OWL**

Static HTML is easy. But how do we make things **change** when we click buttons?
In OWL, we don't manually change the DOM (like `document.getElementById('count').innerText = 5`).
Instead, we change the **State**, and OWL updates the DOM for us.

---

## 🎣 The `useState` Hook

To make a variable "reactive" (meaning the UI updates when it changes), we must wrap it in `useState`.

```javascript
const { Component, useState } = owl;

class Counter extends Component {
    setup() {
        this.state = useState({ value: 0 });
    }
}
```

### Why `setup()`?
The `setup` method is a special lifecycle method in OWL (similar to `constructor` in classes, or the setup function in Vue 3). It runs **once** when the component is created.

---

## 🔢 Example: Building a Counter

Let's modify our `app.js` to build a counter.

```javascript
const { Component, mount, xml, useState } = owl;

class Counter extends Component {
  static template = xml`
    <div class="counter">
      <p>Count: <span t-esc="state.value"/></p>
      <button t-on-click="increment">Increment</button>
    </div>
  `;

  setup() {
    this.state = useState({ value: 0 });
  }

  increment() {
    this.state.value++;
  }
}

mount(Counter, document.body);
```

### 🧐 Breaking it down logic:

1.  **`t-esc="state.value"`**:
    This is a QWeb directive. It escapes the content of `state.value` and puts it inside the `<span>`. It's like saying `<span>{{ state.value }}</span>` in other frameworks.

2.  **`t-on-click="increment"`**:
    This tells OWL: "When the user clicks this button, run the `increment` method."

3.  **`this.state.value++`**:
    Because `this.state` was created with `useState`, OWL detects this change. It immediately re-renders the component to show the new number.

---

## ⚡ Reviewing the Rules

1.  **Define State in `setup()`**: Don't define it in the class body directly if you want it to be reactive.
2.  **Use `t-on-click`**: To attach events.
3.  **Update State Directly**: Just do `state.prop = new value`. No `setState(...)` needed!

---

### 🧭 Next Lesson
What if we want to split our app into smaller pieces?
👉 **Lesson 6: Components & Sub-Components** — organizing your code.
