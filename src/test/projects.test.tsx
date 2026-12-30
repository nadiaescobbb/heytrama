import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Projects from "@/pages/Projects";

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={["/proyectos"]}>
      <Projects />
    </MemoryRouter>,
  );

describe("Proyectos", () => {
  it("muestra Cuore con su enlace y Entrea sin enlace ni imagen", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: "Visitar el sitio" }),
    ).toHaveAttribute("href", "https://www.cuorejoyeriayrelojeria.com/");

    const entrea = within(screen.getByRole("region", { name: "Entrea" }));
    expect(entrea.getByText("En desarrollo")).toBeInTheDocument();
    expect(entrea.queryByRole("link")).not.toBeInTheDocument();
    expect(entrea.queryByRole("img")).not.toBeInTheDocument();
  });

  it("invita a contar el proyecto en el formulario de la home", () => {
    renderPage();
    const next = within(
      screen.getByRole("region", { name: "Acá entra el tuyo" }),
    );

    expect(
      next.getByRole("link", { name: "Contar mi proyecto" }),
    ).toHaveAttribute("href", "/#contacto");
  });

  it("marca la página actual en el menú", () => {
    renderPage();
    const nav = within(
      screen.getByRole("navigation", { name: "Navegación principal" }),
    );

    expect(nav.getByRole("link", { name: "Proyectos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
