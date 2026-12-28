import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Metodologia from "@/components/Metodologia";

const NAMES = ["Entender", "Estructurar", "Diseñar", "Desarrollar"];

const step = (name: string) =>
  screen.getByRole("button", { name, hidden: true });

const openSteps = () =>
  NAMES.filter((name) => step(name).getAttribute("aria-expanded") === "true");

const contentOf = (name: string) =>
  document.getElementById(step(name).getAttribute("aria-controls") ?? "");

describe("Metodologia", () => {
  it("conserva el ancla del menú y arranca con Entender abierta", () => {
    const { container } = render(<Metodologia />);

    expect(container.querySelector("#proceso")).toBeInTheDocument();
    expect(openSteps()).toEqual(["Entender"]);
  });

  it("abre la etapa tocada y cierra la anterior", () => {
    render(<Metodologia />);
    fireEvent.click(step("Diseñar"));

    expect(openSteps()).toEqual(["Diseñar"]);
  });

  it("no cierra la etapa abierta al tocarla", () => {
    render(<Metodologia />);
    fireEvent.click(step("Entender"));

    expect(openSteps()).toEqual(["Entender"]);
  });

  it("oculta el contenido cerrado a los lectores de pantalla", () => {
    render(<Metodologia />);

    expect(contentOf("Entender")).toHaveAttribute("aria-hidden", "false");
    NAMES.slice(1).forEach((name) => {
      expect(contentOf(name)).toHaveAttribute("aria-hidden", "true");
    });
  });
});
