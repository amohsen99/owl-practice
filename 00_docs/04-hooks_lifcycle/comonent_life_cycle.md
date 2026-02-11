const { Component, xml, useState, onWillStart, onMounted, onWillUnmount, onWillDestroy, onPatched } = owl;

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

        onWillStart(async () => {
            console.log("2. onWillStart: جاري جلب بيانات أولية (قبل الرسم)");
            // يمكنك عمل fetch هنا
        });

        onMounted(() => {
            console.log("3. onMounted: المكون الآن ظاهر في المتصفح وجاهز للتفاعل");
        });

        onPatched(() => {
            console.log("4. onPatched: تم تحديث الواجهة بنجاح بعد تغيير الـ state");
        });

        onWillUnmount(() => {
            console.log("5. onWillUnmount: المكون سيختفي الآن");
        });

        onWillDestroy(() => {
            console.log("6. onWillDestroy: تم تدمير المكون وتنظيف الذاكرة");
        });
    }

    updateState() {
        this.state.value++;
    }
}