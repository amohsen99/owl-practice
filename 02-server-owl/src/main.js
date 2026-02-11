import { mount } from "@odoo/owl";
import { Root } from "./component/root.js";
import { Foreach } from "./component/foreach.js";
import { VariablesExplainer } from "./component/set_value.js";
import { AttributesDemo } from "./component/attributes.js";
import { StructureDebuging } from "./component/structure_debuging.js";
import { ProductManager } from "./component/product_lifecycle.js";
// Owl Components

// mount(Root, document.body);
// mount(VariablesExplainer, document.body);
// mount(StructureDebuging, document.body);
// mount(LifecycleDemo, document.body);
mount(ProductManager, document.body);
