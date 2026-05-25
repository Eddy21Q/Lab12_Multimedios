const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    .weather {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem;
      border: 1px solid #2f2f2f;
      border-radius: 0.75rem;
      background: #202020;
      color: white;
    }

    .city,
    .condition {
      margin: 0;
      color: #cfcfcf;
      font-size: 0.95rem;
    }

    .temperature {
      margin: 0;
      color: #ffe000;
      font-size: 2rem;
      font-weight: 900;
      line-height: 1;
    }
  </style>

  <section class="weather" part="weather">
    <p class="city" part="city"></p>
    <p class="temperature" part="temperature"></p>
    <p class="condition" part="condition"></p>
  </section>
`;

class WeatherTime extends HTMLElement {
  static get observedAttributes() {
    return ["city", "temperature", "condition"];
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

  render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.querySelector(".city").textContent =
      this.getAttribute("city") ?? "Liberia";
    this.shadowRoot.querySelector(".temperature").textContent =
      this.getAttribute("temperature") ?? "31 C";
    this.shadowRoot.querySelector(".condition").textContent =
      this.getAttribute("condition") ?? "Sunny";
  }
}

customElements.define("weather-time", WeatherTime);
