
# دليل إعداد بيئة تطوير OWL (Odoo Window Library)

**إعداد:** مهندس محسن | **التاريخ:** ديسمبر 2025

هذا الدليل يشرح كيفية بناء مشروع OWL مستقل باستخدام أدوات الـ Toolchain الحديثة (NPM & Vite) من الصفر.

---

## الخطوة الأولى: تثبيت مدير إصدارات نود (NVM)

بدلاً من تثبيت Node.js بشكل مباشر، نستخدم **NVM** للتحكم في الإصدارات وتجنب مشاكل الصلاحيات (`sudo`).

1. افتح الـ Terminal وقم بتحميل سكريبت التثبيت:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

```


2. قم بتفعيل NVM في الجلسة الحالية:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

```



---

## الخطوة الثانية: تثبيت Node.js (الإصدار المستقر)

نحتاج إلى إصدار حديث (v18 أو أعلى) لضمان توافق المكتبات الحديثة مثل **Vite**.

1. تثبيت أحدث إصدار LTS (Long Term Support):
```bash
nvm install --lts

```


2. التأكد من نجاح التثبيت:
```bash
node -v  # يجب أن يظهر v18.x أو v20.x
npm -v   # مدير الحزم

```



---

## الخطوة الثالثة: إنشاء مشروع OWL جديد

سنقوم بتهيئة المشروع وتثبيت المكتبات اللازمة.

1. إنشاء مجلد المشروع:
```bash
mkdir my-owl-app && cd my-owl-app

```


2. تهيئة ملف `package.json`:
```bash
npm init -y

```


3. تثبيت مكتبة OWL ومحرك التشغيل Vite:
```bash
npm install @odoo/owl
npm install --save-dev vite

```



---

## الخطوة الرابعة: هيكلة ملفات الكود

يجب إنشاء الملفات التالية في مجلد المشروع الرئيسي:

### 1. ملف `index.html`

وهو الصفحة الرئيسية التي سيعمل عليها التطبيق.

```html
<!DOCTYPE html>
<html>
<head><title>OWL App</title></head>
<body>
    <div id="root"></div>
    <script type="module" src="./main.js"></script>
</body>
</html>

```

### 2. ملف `app.js` (المكون الأساسي)

هنا نكتب منطق الـ Component باستخدام OWL.

```javascript
import { Component, xml, useState } from "@odoo/owl";

export class Root extends Component {
    static template = xml`
        <div>
            <h1>مرحباً بك في OWL</h1>
            <button t-on-click="add">العداد: <t t-esc="state.value"/></button>
        </div>`;
    setup() {
        this.state = useState({ value: 0 });
    }
    add() { this.state.value++; }
}

```

### 3. ملف `main.js` (نقطة الانطلاق)

```javascript
import { mount } from "@odoo/owl";
import { Root } from "./app.js";

mount(Root, document.getElementById("root"));

```

---

## الخطوة الخامسة: التشغيل والتطوير

1. افتح ملف `package.json` وأضف هذه الأسطر في قسم `"scripts"`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build"
}

```


2. ابدأ بيئة التطوير السريع:
```bash
npm run dev

```


3. افتح الرابط الموضح (غالباً `http://localhost:5173`).

---

## ملاحظات تقنية هامة (للمقابلة):

* **Vite:** نستخدمه لأنه يوفر **HMR (Hot Module Replacement)** الذي يحدث المتصفح لحظياً عند حفظ الملفات.
* **Scoped CSS:** يمكنك إضافة ملف CSS واستيراده في `main.js` لعمل تنسيق للمكونات.
* **Production:** عند الانتهاء، نستخدم `npm run build` لإنتاج ملفات مضغوطة جاهزة للرفع.

---