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

class ProductItem extends Component {
  static template = xml`
        <div class="product-item p-3 mb-2 border rounded bg-light">
            <div class="d-flex justify-content-between align-items-center flex-wrap">
                <div class="mb-2 mb-sm-0">
                    <span class="badge bg-secondary me-2">ID: <t t-esc="props.product.id"/></span>
                    <span class="fs-5 fw-bold">Name: <t t-esc="props.product.name"/></span>
                </div>
                <div class="btn-group" role="group">
                    <button class="btn btn-outline-primary btn-sm" t-on-click="() => props.onUpdate(props.product.id)">
                        Update Props
                    </button>
                    <button class="btn btn-outline-danger btn-sm" t-on-click="() => props.onDelete(props.product.id)">
                        Unmount/Destroy
                    </button>
                </div>
            </div>
            <div class="mt-2 small text-secondary">
                <i class="bi bi-terminal"></i> 
                Watch console for <span class="badge bg-info text-dark">[Product <t t-esc="props.product.id"/>]</span> logs
            </div>
        </div>
    `;

  setup() {
    const id = this.props.product.id;
    console.log(
      `%c[Product ${id}] 1. setup`,
      "color: #7f8c8d; font-weight: bold"
    );

    onWillStart(() =>
      console.log(`%c[Product ${id}] 2. onWillStart`, "color: #f39c12")
    );
    onMounted(() =>
      console.log(
        `%c[Product ${id}] 3. onMounted`,
        "color: #27ae60; font-weight: bold"
      )
    );
    onWillRender(() =>
      console.log(`%c[Product ${id}] 4. onWillRender`, "color: #3498db")
    );
    onRendered(() =>
      console.log(`%c[Product ${id}] 5. onRendered`, "color: #2980b9")
    );
    onWillPatch(() =>
      console.log(`%c[Product ${id}] 6. onWillPatch`, "color: #e67e22")
    );
    onPatched(() =>
      console.log(`%c[Product ${id}] 7. onPatched`, "color: #d35400")
    );
    onWillUpdateProps((nextProps) =>
      console.log(
        `%c[Product ${id}] 8. onWillUpdateProps`,
        "color: #8e44ad",
        nextProps
      )
    );
    onWillUnmount(() =>
      console.log(`%c[Product ${id}] 9. onWillUnmount`, "color: #c0392b")
    );
    onWillDestroy(() =>
      console.log(
        `%c[Product ${id}] 10. onWillDestroy`,
        "color: #c0392b; font-weight: bold"
      )
    );
    onError((error) => console.error(`[Product ${id}] 11. onError`, error));
  }
}

export class ProductManager extends Component {
  static components = { ProductItem };
  static template = xml`
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card shadow border-0 overflow-hidden">
                        <div class="card-header bg-dark text-white p-4">
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <h2 class="h4 mb-1">Product Lifecycle Manager</h2>
                                    <p class="mb-0 small opacity-75 text-uppercase fw-bold ls-1">Testing Suite</p>
                                </div>
                                <button class="btn btn-primary px-4 shadow-sm" t-on-click="addProduct">
                                    <i class="bi bi-plus-circle me-2"></i> Add Product
                                </button>
                            </div>
                        </div>
                        <div class="card-body bg-white p-4">
                            <div class="alert alert-light border mb-4">
                                <h6 class="alert-heading fw-bold mb-2">Instructions:</h6>
                                <ol class="mb-0 small">
                                    <li>Open your browser console (<strong>F12</strong> or <strong>Right Click > Inspect > Console</strong>).</li>
                                    <li><strong>Add Product:</strong> Watch <code>setup</code> -> <code>onWillStart</code> -> <code>onMounted</code>.</li>
                                    <li><strong>Update Props:</strong> Watch <code>onWillUpdateProps</code> -> <code>onWillPatch</code> -> <code>onPatched</code>.</li>
                                    <li><strong>Delete Product:</strong> Watch <code>onWillUnmount</code> -> <code>onWillDestroy</code>.</li>
                                </ol>
                            </div>
                            
                            <div class="product-list mt-4">
                                <t t-foreach="state.products" t-as="product" t-key="product.id">
                                    <ProductItem product="product" onDelete.bind="deleteProduct" onUpdate.bind="updateProduct"/>
                                </t>
                                <t t-if="state.products.length === 0">
                                    <div class="text-center py-5 border rounded-3 bg-light border-dashed">
                                        <div class="mb-3">
                                            <i class="bi bi-box-seam display-4 text-muted"></i>
                                        </div>
                                        <p class="text-muted">No products being tested. Click the button above to spawn a component.</p>
                                    </div>
                                </t>
                            </div>
                        </div>
                        <div class="card-footer bg-light p-3 text-center border-top">
                            <p class="small text-muted mb-0">Total Active Components: <span class="badge bg-dark rounded-pill"><t t-esc="state.products.length"/></span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  setup() {
    this.nextId = 1;
    this.state = useState({
      products: [],
    });
  }

  addProduct() {
    const id = this.nextId++;
    this.state.products.push({ id, name: `Product v1.0` });
  }

  deleteProduct(id) {
    this.state.products = this.state.products.filter((p) => p.id !== id);
  }

  updateProduct(id) {
    const product = this.state.products.find((p) => p.id === id);
    if (product) {
      // Update the property to trigger onWillUpdateProps in child
      const currentVersion = parseFloat(product.name.split("v")[1] || "1.0");
      product.name = `Product v${(currentVersion + 0.1).toFixed(1)}`;
    }
  }
}
