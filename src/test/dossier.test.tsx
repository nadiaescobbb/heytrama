import { describe, it, expect } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "@/App";

describe("App routes", () => {
  it("renders NotFound for unknown project routes", async () => {
    render(
      <MemoryRouter initialEntries={["/proyectos/slug-inexistente"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/No encontramos esta página/i, {}, { timeout: 10000 })
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Volver al inicio/i })).toHaveAttribute(
      "href",
      "/",
    );
    await waitFor(() =>
      expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex,follow",
      ),
    );
  });

  it("renders Diseño y desarrollo web page", async () => {
    render(
      <MemoryRouter initialEntries={["/diseno-desarrollo-web"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Un sitio del tamaño de tu negocio/i,
      })
    ).toBeInTheDocument();
  });

  it("renders Software y aplicaciones page", async () => {
    render(
      <MemoryRouter initialEntries={["/software-aplicaciones"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Que el sistema hable como tu equipo/i,
      })
    ).toBeInTheDocument();
  });

  it("changes the example words when another trade is chosen", async () => {
    render(
      <MemoryRouter initialEntries={["/software-aplicaciones"]}>
        <App />
      </MemoryRouter>
    );

    const vet = await screen.findByRole("button", { name: "Veterinaria" });
    expect(screen.getByText("Entró un auto.")).toBeInTheDocument();
    expect(vet).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(vet);

    expect(vet).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Llegó Milo.")).toBeInTheDocument();
    expect(screen.queryByText("Entró un auto.")).not.toBeInTheDocument();
  });

  it.each([
    ["/diseno-desarrollo-web", /páginas web en Argentina/i, "/software-aplicaciones"],
    ["/software-aplicaciones", /software a medida.*en Argentina/i, "/diseno-desarrollo-web"],
  ])("keeps %s readable for search engines", async (path, service, sibling) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    );

    expect(await screen.findByText(service)).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === sibling),
    ).toBe(true);
  });
});
