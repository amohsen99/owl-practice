This is **Lesson 6: Components & Sub-Components**

One giant `Root` component is hard to manage.
Just like LEGO blocks, we build big apps by combining smaller **Components**.

---

## 🧩 Creating a Child Component

Let's make a generic `Card` component that displays a title and some content.

```javascript
class Card extends Component {
  static template = xml`
    <div class="card">
      <h3><t t-esc="props.title"/></h3>
      <div class="content">
        <t t-slot="default"/>
      </div>
    </div>
  `;
}
```

Wait, what are `props`?

## 🎁 Props (Data from Parent to Child)

**Props** are arguments you pass to a component.
*   In the Parent (HTML): `<Card title="'My Card'" />`
*   In the Child (JS): Access it via `this.props.title`.

---

## 👨‍👩‍👧 Using the Child in the Parent

To use `Card` inside `Root`, you must **register** it in the `components` list.

```javascript
class Root extends Component {
  static template = xml`
    <div>
      <h1>My Dashboard</h1>

      <!-- Using the Child Component -->
      <Card title="'Users'">
        <p>List of users here...</p>
      </Card>
      
      <Card title="'Settings'">
        <button>Click Me</button>
      </Card>
    </div>
  `;

  // IMPORTANT: Register components here!
  static components = { Card };
}
```

### 🧐 Breaking it down logic:

1.  **`static components = { Card }`**:
    This tells the `Root` component: "I know what `<Card/>` is."

2.  **Passing Props**:
    `title="'Users'"` — Notice the double quotes wrapping single quotes? That's because we are passing a string.
    If we passed a variable, it would be `title="someVariable"`.

3.  **`t-slot="default"`**:
    This is where the "children" go.
    Everything inside `<Card> ... </Card>` is injected where `<t t-slot="default"/>` is placed.

---

## 🏁 Summary

| Concept | Description |
| :--- | :--- |
| **Sub-Component** | A component used inside another component. |
| **Registration** | You must add sub-components to `static components`. |
| **Props** | Read-only data passed from Parent to Child (`this.props`). |
| **Slots** | Placeholders for content passed from the Parent. |

---

### 🎓 You Graduated!
You now know the core of OWL:
1.  **Architecture** (Virtual DOM)
2.  **Setup** (VS Code, Live Server)
3.  **Reactivity** (`useState`)
4.  **Components** (Props, Composition)

**What's next?**
Go build something! Try recreating a simple website section using OWL components.
