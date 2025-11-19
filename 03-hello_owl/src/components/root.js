import { Component, xml, useState } from "@odoo/owl"
export class Root extends Component {
    static template = xml`
    <div t-on-click="update">
        <t t-esc="state.text"/></div>
    `;

    state =useState({
        text:"hello state"
    });
    update(){
        this.state.text=this.state.text=="hello state"?"hello state updated":"hello state";
    }
    
    }