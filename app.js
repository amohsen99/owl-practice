// NOTE: Do NOT use type="module" here. owl.iife.js exposes a global `owl`.
const { Component, mount, xml, useState } = owl;

class Portfolio extends Component {
  static template = xml`
    <div class="container">
      <section class="hero">
        <div>
          <div class="tag">AVAILABLE FOR WORK</div>
          <h1><t t-esc="state.owner.name"/></h1>
          <p class="muted">
            <t t-esc="state.owner.title"/> — <t t-esc="state.owner.location"/>
          </p>
          <div class="spacer"></div>
          <a class="btn" t-att-href="state.owner.contactLink" target="_blank" rel="noreferrer">Contact me</a>
        </div>
        <div class="pill">
          <span>📧</span>
          <span><t t-esc="state.owner.email"/></span>
        </div>
      </section>

      <div class="spacer"></div>

      <section class="card">
        <h3>About</h3>
        <p class="muted"><t t-esc="state.owner.about"/></p>
      </section>

      <section>
        <div class="spacer"></div>
        <h2 style="margin:0 0 10px 0">Projects</h2>
        <div class="grid">
          <t t-foreach="state.projects" t-as="p" t-key="p.id">
            <article class="card">
              <h3><t t-esc="p.name"/></h3>
              <p class="muted"><t t-esc="p.desc"/></p>
              <div class="skills">
                <t t-foreach="p.tech" t-as="t" t-key="t">
                  <span class="pill"><t t-esc="t"/></span>
                </t>
              </div>
              <div class="spacer"></div>
              <a class="btn" t-if="p.link" t-att-href="p.link" target="_blank" rel="noreferrer">View</a>
            </article>
          </t>
        </div>
      </section>

      <section class="card">
        <h3>Skills</h3>
        <div class="skills">
          <t t-foreach="state.skills" t-as="s" t-key="s">
            <span class="pill"><t t-esc="s"/></span>
          </t>
        </div>
      </section>

      <footer>
        © <t t-esc="new Date().getFullYear()"/> <t t-esc="state.owner.name"/> —
        <a t-att-href="'mailto:'+state.owner.email"><t t-esc="state.owner.email"/></a>
      </footer>
    </div>
  `;

  setup() {
    this.state = useState({
      owner: {
        name: "Your Name",
        title: "Frontend Engineer",
        location: "Cairo, EG",
        email: "you@example.com",
        contactLink: "mailto:you@example.com",
        about:
          "I build fast, delightful web apps. Focus on React/OWL, TypeScript, and performance. I love clean UI and DX.",
      },
      projects: [
        {
          id: 1,
          name: "FCES Menu Bot",
          desc: "Telegram bot for educational content with Cloudflare Workers + D1, admin dashboards, and caching.",
          tech: ["Cloudflare Workers", "D1", "Telegram", "TypeScript"],
          link: "#",
        },
        {
          id: 2,
          name: "Villa Barba Microsite",
          desc: "High-converting landing for a Luxor villa with booking hooks and analytics.",
          tech: ["OWL", "QWeb", "SEO", "Netlify"],
          link: "#",
        },
        {
          id: 3,
          name: "Prime Print Dashboard",
          desc: "Internal dashboard for orders, quotes, and invoicing.",
          tech: ["React", "NestJS", "PostgreSQL"],
          link: "#",
        },
      ],
      skills: [
        "OWL/QWeb",
        "React",
        "TypeScript",
        "Node/NestJS",
        "Cloudflare Workers",
        "D1/SQLite",
        "PostgreSQL",
        "Redis",
        "CSS/SCSS",
        "Tailwind",
      ],
    });
  }

}
console.log(useState())

// Mount to the #app div
mount(Portfolio, document.getElementById("app"));
