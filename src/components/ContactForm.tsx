import MascotaTrama from "@/components/MascotaTrama";
import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { waLink } from "@/data/projects";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/tramapriv@gmail.com";

const SERVICE_GROUPS = [
  {
    group: "Diseño y desarrollo web",
    options: [
      "Sitio web o landing page",
      "Tienda o catálogo online",
      "Rediseño o mejora de un sitio existente",
      "Otro proyecto web",
    ],
  },
  {
    group: "Software y aplicaciones",
    options: [
      "Aplicación web",
      "Sistema o herramienta interna",
      "Software a medida",
      "Plataforma educativa o producto interactivo",
    ],
  },
  {
    group: "Otros",
    options: [
      "Definición y diseño de un proyecto",
      "No estoy seguro todavía",
    ],
  },
] as const;

const BUDGET_OPTIONS = [
  "Hasta USD 250",
  "USD 251–400",
  "USD 401–600",
  "USD 601–1.000",
  "Más de USD 1.000",
  "Necesito orientación",
];

export const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedMessage.length < 10) {
      setError(
        "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres)."
      );
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          whatsapp: whatsapp.trim(),
          service,
          budget,
          message: trimmedMessage,
          _replyto: trimmedEmail,
          _subject: `Nuevo proyecto de ${trimmedName} — ${service} (${budget})`,
          _template: "table",
        }),
      });

      const data: { success?: boolean | string; message?: string } =
        await res.json();

      // FormSubmit puede devolver HTTP 200 aunque el envío haya fallado.
      if (!res.ok || String(data.success) !== "true") {
        console.error("FormSubmit rechazó el envío:", data);
        throw new Error(data.message || "No se pudo enviar el formulario.");
      }

      setSent(true);
    } catch (err) {
      console.error("Error al enviar el formulario:", err);

      setError(
        "No pudimos enviar tu consulta. Intentá nuevamente o escribinos por WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = waLink(
    `Hola, soy ${name.trim() || "[Tu Nombre]"} (${email.trim() || "[Email]"}). Quiero consultar sobre ${service || "[Servicio]"} con un presupuesto de ${budget || "[Presupuesto]"}. Detalle: ${message.trim() || "Sin detalle"}`
  );

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="text-center space-y-4 py-10 bg-transparent p-4"
      >
        <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center mx-auto text-xl font-medium">
          <Check className="w-6 h-6" />
        </div>

        <h3 className="font-heading text-2xl font-medium text-foreground">
          Recibimos tu consulta. Gracias por contarnos sobre tu proyecto.
        </h3>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 bg-transparent"
    >
      <p className="font-sans text-sm text-foreground">
        <span aria-hidden="true">*</span> Campo obligatorio
      </p>

      {/* Nombre y datos de contacto */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="font-sans text-micro uppercase text-foreground font-medium block"
          >
            Nombre y apellido *
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            placeholder="Tu nombre y apellido"
            className="w-full rounded-md border border-border bg-background/70 px-3 py-2.5 text-[15px] font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
          />
        </div>

        <div className="space-y-8">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="font-sans text-micro uppercase text-foreground font-medium block"
            >
              Email de contacto *
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="tu@email.com"
              className="w-full rounded-md border border-border bg-background/70 px-3 py-2.5 text-[15px] font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-whatsapp"
              className="font-sans text-micro uppercase text-foreground font-medium block"
            >
              WhatsApp (opcional)
            </label>

            <input
              id="contact-whatsapp"
              name="whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              autoComplete="tel"
              placeholder="+54 9 ..."
              className="w-full rounded-md border border-border bg-background/70 px-3 py-2.5 text-[15px] font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
            />
          </div>
        </div>
      </div>

      {/* Tipo de servicio */}
      <fieldset className="space-y-5">
        <legend className="font-sans text-micro uppercase text-foreground font-medium">
          ¿Qué necesitás? *
        </legend>

        <div className="space-y-4">
          {SERVICE_GROUPS.map(({ group, options }) => (
            <div key={group} className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.04em] text-muted-foreground">
                {group}
              </p>
              <div className="flex flex-wrap gap-2">
                {options.map((item) => {
                  const isSelected = service === item;

                  return (
                    <label key={item} className="cursor-pointer">
                      <input
                        type="radio"
                        name="service"
                        value={item}
                        checked={isSelected}
                        onChange={() => setService(item)}
                        required
                        className="peer sr-only"
                      />

                      <span
                        className={`inline-flex rounded-full border px-3.5 py-1.5 font-sans text-tag font-medium transition-all duration-300 ease-out peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:border-foreground hover:text-foreground"
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Presupuesto estimado */}
      <fieldset className="space-y-3">
        <legend className="font-sans text-micro uppercase text-foreground font-medium">
          Presupuesto estimado
        </legend>

        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((item) => {
            const isSelected = budget === item;

            return (
              <label key={item} className="cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value={item}
                  checked={isSelected}
                  onChange={() => setBudget(item)}
                  className="peer sr-only"
                />

                <span
                  className={`inline-flex rounded-full border px-3.5 py-1.5 font-sans text-tag font-medium transition-all duration-300 ease-out peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {item}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Detalle del proyecto */}
      <div>
        <div className="flex items-end justify-between gap-4">
          <label
            htmlFor="contact-message"
            className="pb-1.5 font-sans text-micro uppercase text-foreground font-medium block"
          >
            ¿Qué necesitás resolver? *
          </label>

          {/* Apoyada en el borde del campo, mirando lo que se escribe. */}
          <span
            className="pointer-events-none mr-6 block shrink-0 md:mr-10"
            aria-hidden="true"
          >
            <MascotaTrama size={88} mirada="campo" />
          </span>
        </div>

        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);

            if (error) {
              setError("");
            }
          }}
          rows={4}
          required
          minLength={10}
          maxLength={2000}
          placeholder="Contanos qué hace tu negocio u organización, qué proyecto tenés en mente o qué te gustaría mejorar. No hace falta que tengas todo definido."
          className="w-full resize-none rounded-md border border-border bg-background/70 px-3 py-2.5 text-[15px] font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
        />

        <p className="mt-1.5 text-xs text-muted-foreground text-right font-sans">
          {message.length}/2000
        </p>
      </div>

      {/* Error y alternativa por WhatsApp */}
      {error && (
        <div className="space-y-2 pt-2">
          <p
            role="alert"
            aria-live="assertive"
            className="border-l-2 border-foreground pl-3 text-[15px] md:text-sm text-foreground font-sans font-medium"
          >
            {error}
          </p>

          <a
            href={whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] md:text-sm font-sans font-medium underline text-foreground hover:text-[var(--heytrama-neutral-600)] transition-colors"
          >
            <span>Enviar directamente por WhatsApp</span>
          </a>
        </div>
      )}

      <div className="space-y-3">
        {/* Botón de envío */}
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="btn-primary-trama group w-full justify-center px-5 py-3.5 font-sans text-btn font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {isSubmitting ? "Enviando..." : "Enviar consulta"}
          </span>
        </button>

        <p className="text-xs leading-relaxed text-muted-foreground font-sans">
          La información enviada se utiliza únicamente para responder tu consulta
          y evaluar el proyecto.
        </p>
      </div>
    </form>
  );
};
