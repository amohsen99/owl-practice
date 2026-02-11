import { Component, xml, useState } from "@odoo/owl";

export class StructureDebuging extends Component {
    static template = xml`
        <div class="p-4">
            <t t-log="state.selectedTag"/>

            <h3>Advanced Directives Demo</h3>

            <select t-model="state.selectedTag" class="form-select mb-3">
                <option value="h1">عنوان ضخم (H1)</option>
                <option value="h5">عنوان صغير (H5)</option>
                <option value="div">مربع عادي (Div)</option>
            </select>

            <t t-tag="state.selectedTag" class="text-primary">
                أنا أتغير حسب اختيارك!
            </t>

            <t t-if="state.needsDebug">
                <t t-debug="true"/>
            </t>
            
            <button t-on-click="() => state.needsDebug = true" class="btn btn-danger mt-3">
                إيقاف الكود للفحص (Debug)
            </button>

            <hr/>

            <p t-translation="off" class="text-muted">
                Technical ID: SYSTEM_ROOT_001 (Non-translatable)
            </p>
        </div>
    `;

    setup() {
        this.state = useState({
            selectedTag: "h1",
            needsDebug: false
        });
    }
}