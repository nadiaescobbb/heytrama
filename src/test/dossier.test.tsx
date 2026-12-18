import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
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
        name: /Sitios web claros para presentar tu negocio/i,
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
        name: /Aplicaciones web y software a medida/i,
      })
    ).toBeInTheDocument();
  });
});