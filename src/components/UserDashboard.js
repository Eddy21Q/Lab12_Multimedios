const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
      width: min(92vw, 680px);
    }

    .panel {
      display: grid;
      gap: 1rem;
      padding: 1rem;
      border: 1px solid #272727;
      border-radius: 1rem;
      background: #1b1b1b;
      box-shadow: 0 22px 55px rgb(0 0 0 / 35%);
    }

    .status {
      display: flex;
      justify-content: center;
    }

    @media (width >= 640px) {
      .panel {
        grid-template-columns: 1.4fr 1fr;
        align-items: stretch;
      }

      .status {
        grid-column: 1 / -1;
      }
    }
  </style>

  <section class="panel" part="panel">
    <user-card
      name="Alonso"
      role="Profesor"
      avatar="https://manz.dev/avatars/alons.png"
      part="user-card"
    ></user-card>

    <weather-time
      city="Liberia"
      temperature="31 &deg;C"
      condition="Sunny"
      part="weather-time"
    ></weather-time>

    <div class="status" part="status">
      <warning-badge pulsing part="warning-badge">Sesi&oacute;n por expirar</warning-badge>
    </div>
  </section>
`;

class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.addEventListener("user-greet", this.handleUserGreet);
  }

  disconnectedCallback() {
    this.removeEventListener("user-greet", this.handleUserGreet);
  }

  handleUserGreet = (event) => {
    const $badge = this.shadowRoot.querySelector("warning-badge");
    const { name } = event.detail;

    $badge.message = `Hola ${name}, sesion activa`;
    $badge.removeAttribute("pulsing");
  };
}

customElements.define("user-dashboard", UserDashboard);
