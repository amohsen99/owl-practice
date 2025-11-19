const { Component, mount, xml } = owl;

// Owl Components
class Root extends Component {
  static template = xml`<div>hello mohsen</div>`;
}

mount(Root, document.body);