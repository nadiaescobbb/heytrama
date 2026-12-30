import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Nav } from "@/components/Nav";

const renderNav = () => render(
  <MemoryRouter initialEntries={["/"]}>
    <Nav />
  </MemoryRouter>
);

describe("Nav", () => {
  it("renders brand name on home", () => {
    renderNav();
    expect(screen.getAllByText("HeyTrama").length).toBeGreaterThan(0);
  });

  it("renders brand name and secondary Volver on non-home route", () => {
    render(
      <MemoryRouter initialEntries={["/proyectos/famvar"]}>
        <Nav />
      </MemoryRouter>
    );
    expect(screen.getAllByText("HeyTrama").length).toBeGreaterThan(0);
    expect(screen.getByText("Volver")).toBeInTheDocument();
    expect(screen.getByLabelText("Volver atrás")).toBeInTheDocument();
  });

  it("renders Contar mi proyecto CTA", () => {
    renderNav();
    expect(screen.getAllByText("Contar mi proyecto").length).toBeGreaterThan(0);
  });

  it("opens the projects page from home", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Nav variant="home" open={false} onOpenChange={() => undefined} />
      </MemoryRouter>
    );

    screen
      .getAllByRole("link", { name: "Proyectos" })
      .forEach((link) => expect(link).toHaveAttribute("href", "/proyectos"));
  });

  it("links straight to each service and marks the current one", () => {
    render(
      <MemoryRouter initialEntries={["/software-aplicaciones"]}>
        <Nav variant="home" open={false} onOpenChange={() => undefined} />
      </MemoryRouter>
    );

    const web = screen.getAllByRole("link", { name: "Diseño web" });
    const software = screen.getAllByRole("link", { name: "Software" });

    web.forEach((link) => {
      expect(link).toHaveAttribute("href", "/diseno-desarrollo-web");
      expect(link).not.toHaveAttribute("aria-current");
    });
    software.forEach((link) => {
      expect(link).toHaveAttribute("href", "/software-aplicaciones");
      expect(link).toHaveAttribute("aria-current", "page");
    });
    expect(screen.queryByRole("link", { name: "Servicios" })).not.toBeInTheDocument();
  });
});
