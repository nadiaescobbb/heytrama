import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";

afterEach(() => {
  vi.unstubAllGlobals();
});

const renderFooter = () =>
  render(
    <MemoryRouter>
      <FloatingWhatsApp />
      <Footer />
    </MemoryRouter>,
  );

describe("Footer", () => {
  it("ofrece los tres contactos", () => {
    renderFooter();
    const footer = within(screen.getByRole("contentinfo"));

    expect(footer.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/5493625142700"),
    );
    expect(footer.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:tramapriv@gmail.com",
    );
    expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://instagram.com/heytrama",
    );
  });

  it("enlaza las secciones y las páginas del sitio", () => {
    renderFooter();
    const nav = within(
      screen.getByRole("navigation", { name: "Pie de página" }),
    );

    expect(
      nav.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual([
      "/proyectos",
      "/#servicios",
      "/#proceso",
      "/#preguntas",
      "/diseno-desarrollo-web",
      "/software-aplicaciones",
    ]);
  });

  it("vuelve arriba", () => {
    const scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    renderFooter();
    fireEvent.click(screen.getByRole("button", { name: "Volver arriba" }));

    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it("oculta el botón flotante mientras el pie está a la vista", () => {
    let notify: (visible: boolean) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          notify = (isIntersecting) =>
            callback(
              [{ isIntersecting } as IntersectionObserverEntry],
              this as unknown as IntersectionObserver,
            );
        }
        observe() {}
        disconnect() {}
      },
    );
    renderFooter();
    const button = screen.getByLabelText("Contactar por WhatsApp");

    expect(button).not.toHaveClass("invisible");
    act(() => notify(true));
    expect(button).toHaveClass("invisible");
    act(() => notify(false));
    expect(button).not.toHaveClass("invisible");
  });
});
