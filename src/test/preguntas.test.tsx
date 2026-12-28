import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Preguntas } from "@/components/Preguntas";

const QUESTIONS = [
  "No sé bien qué necesito. ¿Escribo igual?",
  "¿Cuánto sale?",
  "¿Y después de publicar?",
];

const headings = () =>
  screen.getAllByRole("heading", { level: 3, hidden: true });

const visibleQuestion = () =>
  headings()
    .filter((heading) => heading.getAttribute("aria-hidden") === "false")
    .map((heading) => heading.textContent);

const answerIsVisible = (text: string) =>
  screen.getByText(text).parentElement?.getAttribute("aria-hidden") === "false";

const next = () =>
  fireEvent.click(screen.getByRole("button", { name: "Otra pregunta" }));

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

describe("Preguntas", () => {
  beforeEach(() => void vi.useFakeTimers());

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("tiene las tres preguntas en orden y arranca con la primera respondida", () => {
    const { container } = render(<Preguntas />);

    expect(container.querySelector("#preguntas")).toBeInTheDocument();
    expect(headings().map((heading) => heading.textContent)).toEqual(QUESTIONS);
    expect(visibleQuestion()).toEqual([QUESTIONS[0]]);
    expect(answerIsVisible("Sí.")).toBe(true);
  });

  it("piensa antes de decir cuánto sale", () => {
    render(<Preguntas />);
    next();

    expect(visibleQuestion()).toEqual([QUESTIONS[1]]);
    advance(1900);
    expect(answerIsVisible("Depende del alcance.")).toBe(false);
    advance(100);
    expect(answerIsVisible("Depende del alcance.")).toBe(true);
  });

  it("vuelve a la primera después de la tercera, también con toques seguidos", () => {
    render(<Preguntas />);
    next();
    next();
    advance(500);

    expect(visibleQuestion()).toEqual([QUESTIONS[2]]);
    expect(answerIsVisible("Seguimos, si querés.")).toBe(true);

    next();
    advance(500);
    expect(visibleQuestion()).toEqual([QUESTIONS[0]]);
    expect(answerIsVisible("Sí.")).toBe(true);
    expect(answerIsVisible("Depende del alcance.")).toBe(false);
  });

  it("responde sin espera con movimiento reducido", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      ...original(query),
      matches: true,
    }));
    render(<Preguntas />);
    next();

    expect(answerIsVisible("Depende del alcance.")).toBe(true);
  });
});
