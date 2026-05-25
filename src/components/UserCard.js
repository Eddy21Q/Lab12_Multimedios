const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    .card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border-radius: 0.75rem;
      background: #111;
      color: white;
      box-shadow: 0 16px 35px rgb(0 0 0 / 35%);
    }

    img {
      --size: 64px;

      width: var(--size);
      height: var(--size);
      border-radius: 50%;
      background: #2a2a2a;
      object-fit: cover;
    }

    .info {
      min-width: 0;
      flex: 1;
    }

    h2,
    p {
      margin: 0;
    }

    h2 {
      font-size: 1.25rem;
      line-height: 1.2;
    }

    p {
      margin-top: 0.2rem;
      color: #b7b7b7;
    }

    button {
      border: 0;
      border-radius: 0.5rem;
      padding: 0.65rem 0.9rem;
      background: #ff5a3c;
      color: #111;
      font-weight: 700;
      cursor: pointer;
    }

    button:hover {
      background: #ff765d;
    }
  </style>

  <article class="card" part="card">
    <img part="avatar" />
    <div class="info" part="content">
      <h2 part="name"></h2>
      <p part="role"></p>
    </div>
    <button type="button" part="button">Saludar</button>
  </article>
`;

class UserCard extends HTMLElement {
  static get observedAttributes() {
    return ["name", "role", "avatar"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("user-greet", {
          bubbles: true,
          composed: true,
          detail: {
            name: this.name,
            role: this.role,
          },
        }),
      );
    });
  }

  attributeChangedCallback() {
    this.render();
  }

  get name() {
    return this.getAttribute("name") ?? "Alonso";
  }

  get role() {
    return this.getAttribute("role") ?? "Profesor";
  }

  get avatar() {
    return this.getAttribute("avatar") ?? "https://manz.dev/avatars/alons.png";
  }

  render() {
    if (!this.shadowRoot) return;

    const $name = this.shadowRoot.querySelector("h2");
    const $role = this.shadowRoot.querySelector("p");
    const $img = this.shadowRoot.querySelector("img");

    $name.textContent = this.name;
    $role.textContent = this.role;
    $img.src = this.avatar;
    $img.alt = this.name;
  }
}

customElements.define("user-card", UserCard);
