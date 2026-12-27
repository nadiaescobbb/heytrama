import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";

describe("ScrollToTop", () => {
  const original = Element.prototype.scrollIntoView;
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    scrollIntoView.mockClear();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    Element.prototype.scrollIntoView = original;
    vi.restoreAllMocks();
  });

  it("vuelve a bajar al tocar dos veces el mismo enlace", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
        <Link to="/#proyectos">Proyectos</Link>
        <section id="proyectos" />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByText("Proyectos"));
    fireEvent.click(screen.getByText("Proyectos"));

    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });
});
