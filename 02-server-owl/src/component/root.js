import { Component, xml, useState, markup } from "@odoo/owl";

// Owl Components
// explain t-esc , t-out , t-on,
export class Root extends Component {
  static template = xml`
    <div t-on-click="changeState">hello <t t-out="state.name" /> </div>
    <br/>
    <button t-on-click="changeState">Change User</button>
    <br/>
    <br/>
    <br/>

      <div> <span>Age:  </span> <t t-esc="state.age"/></div>

    <button t-on-click="increaseAge">Increase Age</button>
    <button t-on-click="decreaseAge">Decrease Age</button>

    <br/>    <br/>

    <t t-if="state.age &lt;  18 and state.age &gt; 0">You are a minor</t>
    <t t-elif="state.age == 18">You are a teenager</t>
    <t t-elif="state.age &gt;  18">You are an adult</t>
    <t t-else="">You are dead</t>
    <br/>
    <t t-out="someText"/>
    <br/>
    <t t-esc="someText"/>
    `;
  value = 200;
  someText = markup`<div>Some Text</div>`;
  state = useState({
    name: "mohsen",
    age: 200,
  });

  increaseAge() {
    this.state.age++;
  }
  decreaseAge() {
    this.state.age--;
  }

  changeState() {
    this.state.name == "mohsen"
      ? (this.state.name = "ali")
      : (this.state.name = "mohsen");
  }
}
