import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { ContactForm } from "@/components/ContactForm";
import { NOT_FOUND_SEO } from "@/lib/seo";

const gtag = vi.fn();
// jsdom no navega: se cancela el clic para no ensuciar la salida.
const stopNavigation = (event: Event) => {
  if ((event.target as Element).closest("a")) event.preventDefault();
};

const events = (name: string) =>
  gtag.mock.calls.filter(([, eventName]) => eventName === name);

const fillAndSubmit = () => {
  for (const [label, value] of [
    ["Nombre y apellido *", "Persona Privada"],
    ["Email de contacto *", "privado@example.com"],
    ["WhatsApp (opcional)", "1100000000"],
    ["¿Qué necesitás resolver? *", "Un mensaje privado de prueba"],
  ]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getAllByRole("radio")[0]);
  fireEvent.click(screen.getByRole("button", { name: "Enviar consulta" }));
};

beforeEach(() => {
  gtag.mockClear();
  window.gtag = gtag;
  window.addEventListener("click", stopNavigation);
});

afterEach(() => {
  delete window.gtag;
  window.removeEventListener("click", stopNavigation);
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("medición de contactos", () => {
  it("registra la consulta enviada sin datos personales", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>().mockResolvedValue(
        new Response(JSON.stringify({ success: "true" }), { status: 200 }),
      ),
    );
    render(<ContactForm />);
    fillAndSubmit();
    await screen.findByText(/Recibimos tu consulta/);

    expect(events("generate_lead")).toHaveLength(1);
    expect(events("generate_lead")[0][2]).toMatchObject({
      budget: "Sin indicar",
    });
    expect(JSON.stringify(gtag.mock.calls)).not.toMatch(
      /privad|example\.com|1100000000/i,
    );
  });

  it("no registra una consulta que falló", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(new Error()));
    render(<ContactForm />);
    fillAndSubmit();
    await screen.findByText(/No pudimos enviar tu consulta/);

    expect(events("generate_lead")).toHaveLength(0);
  });

  it("registra los clics en WhatsApp y en el correo desde cualquier página", () => {
    render(
      <MemoryRouter initialEntries={["/no-existe"]}>
        <App />
      </MemoryRouter>,
    );
    expect(document.title).toBe(NOT_FOUND_SEO.title);

    fireEvent.click(screen.getByRole("link", { name: "Contactar por WhatsApp" }));
    fireEvent.click(document.querySelector('a[href^="mailto:"]')!);

    expect(events("whatsapp_click")).toHaveLength(1);
    expect(events("email_click")).toHaveLength(1);
  });
});
