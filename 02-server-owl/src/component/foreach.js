import { Component, xml } from "@odoo/owl";

export class Foreach extends Component {
    static template = xml`
    <div>
        <t t-foreach="items" t-as="item" t-key="item.id">
            <div t-out="item.name"/>
        </t>
    </div>
    `;
    items = [{name: "Item 1", id: 1}, {name: "Item 2", id: 2}, {name: "Item 3", id: 3}];
}   