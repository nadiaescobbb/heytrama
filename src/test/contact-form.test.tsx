import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("keeps the service required and budget optional", () => {
    const { container } = render(<ContactForm />);

    expect(container.querySelector('input[name="service"]')).toBeRequired();
    expect(container.querySelector('input[name="budget"]')).not.toBeRequired();
    expect(
      screen.getByRole("group", { name: "¿Qué necesitás? *" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("group", { name: "Presupuesto estimado" }))
        .getAllByRole("radio")
        .map((radio) => radio.getAttribute("value")),
    ).toEqual([
      "Hasta USD 500",
      "USD 500 a 1.000",
      "USD 1.000 a 2.000",
      "Más de USD 2.000",
      "Necesito orientación",
    ]);
  });

  it("submits without a budget and shows the confirmation", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ success: "true" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Nombre y apellido *"), {
      target: { value: "Nadia Escobar" },
    });
    fireEvent.change(screen.getByLabelText("Email de contacto *"), {
      target: { value: "nadia@example.com" },
    });
    fireEvent.click(screen.getByLabelText("Sitio web o landing page"));
    fireEvent.change(screen.getByLabelText("¿Qué necesitás resolver? *"), {
      target: { value: "Necesito presentar mi negocio en internet." },
    });

    const form = screen.getByRole("button", { name: "Enviar consulta" }).closest("form");

    if (!form) {
      throw new Error("Contact form was not rendered");
    }

    fireEvent.submit(form);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByRole("heading", { name: "Recibimos tu consulta" }),
    ).toHaveFocus();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      screen.getByText("Gracias, Nadia. Te respondemos a nadia@example.com."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Necesito presentar mi negocio en internet."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("img", { name: /Mascota/ }),
    ).not.toBeInTheDocument();

    const request = fetchMock.mock.calls[0]?.[1];
    expect(request).toBeDefined();
    expect(JSON.parse(String(request?.body))).toMatchObject({
      service: "Sitio web o landing page",
      budget: "",
    });
  }, 10000);

  it("keeps the form and offers WhatsApp when the submission fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>().mockResolvedValue(
        new Response(JSON.stringify({ success: "false" }), { status: 200 }),
      ),
    );
    render(<ContactForm />);

    const message = screen.getByLabelText("¿Qué necesitás resolver? *");
    fireEvent.change(message, {
      target: { value: "Necesito presentar mi negocio en internet." },
    });
    fireEvent.submit(message.closest("form")!);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No pudimos enviar tu consulta. Intentá nuevamente o escribinos por WhatsApp.",
    );
    expect(
      screen.getByRole("link", { name: "Enviar directamente por WhatsApp" }),
    ).toBeInTheDocument();
    expect(message).toHaveValue("Necesito presentar mi negocio en internet.");
  });

  it("replaces the browser bubble with its own notice for a short message", () => {
    render(<ContactForm />);

    const message = screen.getByLabelText("¿Qué necesitás resolver? *");
    Object.defineProperty(message, "validity", {
      value: { tooShort: true, valid: false },
    });

    // fireEvent devuelve false cuando se cancela el globo del navegador.
    expect(fireEvent.invalid(message)).toBe(false);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).",
    );

    fireEvent.change(message, { target: { value: "Ahora cuento algo más" } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the short-message validation and WhatsApp alternative", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("¿Qué necesitás resolver? *"), {
      target: { value: "Muy corto" },
    });
    const form = screen.getByRole("button", { name: "Enviar consulta" }).closest("form");

    if (!form) {
      throw new Error("Contact form was not rendered");
    }

    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).",
      );
    });
    expect(
      screen.getByRole("link", { name: /Enviar directamente por WhatsApp/ }),
    ).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/5493625142700?text="),
    );
  });
});
