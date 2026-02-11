import { Component, xml, useState } from "@odoo/owl";

export class AttributesDemo extends Component {
  static template = xml`
        <div class="card p-3 shadow-lg" style="max-width: 300px; margin: 20px auto;">
            
            <div t-attf-class="card-header bg-{{state.statusColor}} text-white">
                User Profile
            </div>

            <div class="card-body text-center">
                <img t-att-src="state.avatarUrl" 
                     class="rounded-circle mb-3" 
                     style="width: 80px; height: 80px; object-fit: cover;"/>

                <h5 class="card-title"><t t-esc="state.name"/></h5>

                <p t-att-class="{'text-success': state.isOnline, 'text-muted': !state.isOnline}">
                    ● <t t-esc="state.isOnline ? 'Online' : 'Offline'"/>
                </p>

                <button class="btn btn-primary w-100"
                        t-att-disabled="!state.isOnline"
                        t-on-click="sendMessage">
                    Send Message
                </button>

                <button class="btn btn-sm btn-outline-secondary mt-2" t-on-click="toggleStatus">
                    Toggle Status
                </button>
            </div>
        </div>
    `;

  setup() {
    this.state = useState({
      name: "Mohsen",
      isOnline: true,
      statusColor: "success",
      avatarUrl: "https://i.pravatar.cc/150?u=213",
    });
  }

  toggleStatus() {
    this.state.isOnline = !this.state.isOnline;
    // تحديث اللون بناءً على الحالة
    this.state.statusColor = this.state.isOnline ? "danger" : "success";
  }

  sendMessage() {
    alert("Message sent to " + this.state.name);
  }
}
