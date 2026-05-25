import { describe, expect, it, vi, afterEach } from "vitest";
import "./UserCard.js";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("user-card", () => {
  it("renderiza name, role y avatar desde atributos", () => {
    const card = document.createElement("user-card");
    card.setAttribute("name", "Josue");
    card.setAttribute("role", "Estudiante");
    card.setAttribute("avatar", "avatar.png");

    document.body.append(card);

    expect(card.shadowRoot.querySelector("h2").textContent).toBe("Josue");
    expect(card.shadowRoot.querySelector("p").textContent).toBe("Estudiante");
    expect(card.shadowRoot.querySelector("img").getAttribute("src")).toBe(
      "avatar.png",
    );
    expect(card.shadowRoot.querySelector("img").alt).toBe("Josue");
  });

  it("emite user-greet con los datos del usuario al hacer click", () => {
    const card = document.createElement("user-card");
    card.setAttribute("name", "Alonso");
    card.setAttribute("role", "Profesor");
    const onGreet = vi.fn();

    card.addEventListener("user-greet", onGreet);
    document.body.append(card);

    card.shadowRoot.querySelector("button").click();

    expect(onGreet).toHaveBeenCalledTimes(1);
    expect(onGreet.mock.calls[0][0].detail).toEqual({
      name: "Alonso",
      role: "Profesor",
    });
  });
});
