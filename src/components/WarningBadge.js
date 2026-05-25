const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      --color: #ffe000;
      --glow: rgb(255 224 0 / 25%);

      display: inline-flex;
    }

    .badge {
      position: relative;
      overflow: hidden;
      padding: 0.85rem 1rem;
      border: 2px solid var(--color);
      border-radius: 0.75rem;
      background: #131313;
      color: var(--color);
      font-weight: 900;
      text-transform: uppercase;
      box-shadow: 0 0 25px var(--glow);
    }

    .badge::before {
      content: "";
      position: absolute;
      inset: 0;
      opacity: 0.2;
      background: repeating-linear-gradient(
        -45deg,
        transparent 0 12px,
        var(--color) 12px 22px
      );
    }

    .text {
      position: relative;
      z-index: 1;
    }

    :host([pulsing]) .badge {
      animation: pulse 0.8s infinite alternate;
    }

    @keyframes pulse {
      from {
        box-shadow: 0 0 10px var(--glow);
        filter: brightness(0.9);
      }

      to {
        box-shadow: 0 0 35px var(--glow);
        filter: brightness(1.25);
      }
    }
  </style>

  <strong class="badge" part="badge">
    <span class="text" part="text"><slot>Sesi&oacute;n por expirar</slot></span>
  </strong>
`;

class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ["pulsing", "message"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  set message(value) {
    this.setAttribute("message", value);
  }

  get message() {
    return this.getAttribute("message") ?? this.textContent.trim();
  }

  render() {
    if (!this.shadowRoot) return;

    const message = this.getAttribute("message");

    if (message) {
      this.shadowRoot.querySelector(".text").textContent = message;
    }
  }
}

customElements.define("warning-badge", WarningBadge);
