import {
  Component,
  xml,
  useState,
  onWillStart,
  onMounted,
  onWillUnmount,
  onWillDestroy,
  onPatched,
  onWillRender,
  onRendered,
  onWillPatch,
  onWillUpdateProps,
  onError,
} from "@odoo/owl";

export class LifecycleDemo extends Component {
  static template = xml`
        <div class="p-4 border">
            <h2>Lifecycle Hooks Explorer</h2>
            <p>Check the Console to see the magic!</p>
            <button t-on-click="updateState" class="btn btn-primary">
                Update State (Trigger Patch)
            </button>
            <div class="mt-2">Value: <t t-esc="state.value"/></div>
        </div>
    `;

  setup() {
    console.log("1. setup: المكون يبدأ التجهيز");
    this.state = useState({ value: 0 });

    onWillStart( () => {
      console.log("2. onWillStart: جاري جلب بيانات أولية (قبل الرسم)");
      fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then((response) => response.json())
        .then((data) => {
          this.state.value = data.id;
          console.log("3. onWillStart: تم جلب بيانات أولية (قبل الرسم)", data.id);
        });
      // يمكنك عمل fetch هنا
    });

    onMounted(() => {
      console.log("3. onMounted: المكون الآن ظاهر في المتصفح وجاهز للتفاعل");
    });

    onWillRender(() => {
      console.log("4. onWillRender: المكون على وشك الرسم (Render)");
    });

    onRendered(() => {
      console.log("5. onRendered: المكون تم رسمه (Rendered)");
    });

    onWillPatch(() => {
      console.log("6. onWillPatch: المكون على وشك التحديث (Patch)");
    });

    onPatched(() => {
      console.log("7. onPatched: تم تحديث الواجهة بنجاح بعد تغيير الـ state");
    });

    onWillUpdateProps((nextProps) => {
      console.log(
        "8. onWillUpdateProps: المكون على وشك استقبال props جديدة",
        nextProps
      );
    });

    onWillUnmount(() => {
      console.log("9. onWillUnmount: المكون سيختفي الآن");
    });

    onWillDestroy(() => {
      console.log("10. onWillDestroy: تم تدمير المكون وتنظيف الذاكرة");
    });

    onError((error) => {
      console.log("11. onError: حدث خطأ في المكون", error);
    });
  }

  updateState() {
    this.state.value++;
  }
}
