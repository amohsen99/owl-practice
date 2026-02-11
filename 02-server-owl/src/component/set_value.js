import { Component, xml, useState } from "@odoo/owl";

export class VariablesExplainer extends Component {
    // تم حذف static style من هنا

    static template = xml`
        <div class="calculator-card">
            <div class="header">Simple Invoice (t-set / t-value)</div>
            
            <div class="item-list">
                <t t-set="vat_rate" t-value="0.15"/>
                
                <t t-foreach="products" t-as="product" t-key="product.id">
                    <t t-set="tax_amount" t-value="product.price * vat_rate"/>
                    <t t-set="final_price" t-value="product.price + tax_amount"/>
                    
                    <div class="item-row">
                        <div>
                            <t t-esc="product.name"/> 
                            <span class="badge-info">Tax: <t t-esc="tax_amount.toFixed(2)"/></span>
                        </div>
                        <div>$<t t-esc="final_price.toFixed(2)"/></div>
                    </div>
                </t>
            </div>

            <div class="summary">
                <t t-set="footer_note">
                    <small>Prices include <t t-esc="15"/>% VAT. Authorized by <t t-esc="user"/></small>
                </t>
                
                <div class="total-line">
                    <span>Grand Total:</span>
                    <span>$<t t-esc="calculateTotal()"/></span>
                </div>
                
                <div class="footer-container">
                    <t t-out="footer_note"/>
                </div>
            </div>
        </div>
    `;

    setup() {
        this.user = "Admin Mohsen";
        this.products = useState([
            { id: 1, name: "Mouse", price: 20 },
            { id: 2, name: "Keyboard", price: 50 },
            { id: 3, name: "Monitor", price: 200 }
        ]);
    }

    calculateTotal() {
        // حساب الإجمالي شاملاً الضريبة
        const subtotal = this.products.reduce((acc, p) => acc + p.price, 0);
        return (subtotal * 1.15).toFixed(2);
    }
}