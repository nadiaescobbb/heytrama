import MascotaTrama from "@/components/MascotaTrama";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type InvalidEvent,
} from "react";
import { waLink } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";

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
  "Hasta USD 500",
  "USD 500 a 1.000",
  "USD 1.000 a 2.000",
  "Más de USD 2.000",
  "Necesito orientación",
];

const TOO_SHORT_MESSAGE =
  "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).";

/** El asterisco viaja con la última palabra: nunca queda solo en otra línea. */
const RequiredText = ({ children }: { children: string }) => {
  const words = children.split(" ");
  const last = words.pop();

  return (
    <>
      {words.length > 0 && `${words.join(" ")} `}
      <span className="whitespace-nowrap">
        {last}
        {" "}
        <span className="contact-asterisk">*</span>
      </span>
    </>
  );
};

interface OptionProps {
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  required?: boolean;
}

const Option = ({ name, value, checked, onSelect, required }: OptionProps) => (
  <label className="contact-option">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={() => onSelect(value)}
      required={required}
      className="sr-only"
    />
    <span>{value}</span>
  </label>
);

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
  const [isTooShort, setIsTooShort] = useState(false);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sent) return;
    confirmationRef.current?.focus({ preventScroll: true });
    confirmationRef.current?.scrollIntoView?.({
      behavior: "instant",
      block: "center",
    });
  }, [sent]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedMessage.length < 10) {
      setIsTooShort(true);
      setError(TOO_SHORT_MESSAGE);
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

      trackEvent("generate_lead", {
        page_path: window.location.pathname,
        service,
        budget: budget || "Sin indicar",
      });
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

  // El navegador frena el mensaje corto antes de llegar a handleSubmit: en vez
  // de su globo, se muestra el mismo aviso del formulario.
  const handleInvalidMessage = (e: InvalidEvent<HTMLTextAreaElement>) => {
    const field = e.currentTarget;
    if (!field.validity.tooShort) return;

    e.preventDefault();
    setIsTooShort(true);
    setError(TOO_SHORT_MESSAGE);

    if (!field.form?.querySelector("input:invalid")) field.focus();
  };

  const whatsappMessage = waLink(
    `Hola, soy ${name.trim() || "[Tu Nombre]"} (${email.trim() || "[Email]"}). Quiero consultar sobre ${service || "[Servicio]"} con un presupuesto de ${budget || "[Presupuesto]"}. Detalle: ${message.trim() || "Sin detalle"}`
  );

  const intro = (
    <div className="contact-row contact-intro">
      <h2 className="font-heading">Contanos qué necesitás resolver</h2>
      <p>
        Compartinos tu idea o el problema que querés solucionar. Revisaremos
        la información para conocer mejor el proyecto y definir cómo podemos
        ayudarte.
      </p>
    </div>
  );

  if (sent) {
    return (
      <div className="contact-row contact-sent">
        <h2 ref={confirmationRef} tabIndex={-1} className="font-heading">
          Recibimos tu consulta
        </h2>
        <div>
          <p>
            Gracias, {name.trim().split(/\s+/)[0]}. Te respondemos a{" "}
            {email.trim()}.
          </p>
          <p className="contact-sent-message">{message.trim()}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {intro}

      <div className="contact-row">
        <p className="contact-required">
          <span className="contact-asterisk" aria-hidden="true">
            *
          </span>{" "}
          Campo obligatorio
        </p>

        <div className="contact-fields">
          <div>
            <label htmlFor="contact-name">
              <RequiredText>Nombre y apellido</RequiredText>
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
              className="contact-field"
            />
          </div>

          <div>
            <label htmlFor="contact-email">
              <RequiredText>Email de contacto</RequiredText>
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
              className="contact-field"
            />
          </div>

          <div>
            <label htmlFor="contact-whatsapp">WhatsApp (opcional)</label>
            <input
              id="contact-whatsapp"
              name="whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              autoComplete="tel"
              placeholder="+54 9 ..."
              className="contact-field"
            />
          </div>
        </div>
      </div>

      <fieldset className="contact-row" aria-labelledby="contact-service">
        <legend id="contact-service" className="contact-question font-heading">
          <RequiredText>¿Qué necesitás?</RequiredText>
        </legend>

        <div className="contact-groups">
          {SERVICE_GROUPS.map(({ group, options }) => (
            <div key={group}>
              <p>{group}</p>
              <div className="contact-options">
                {options.map((item) => (
                  <Option
                    key={item}
                    name="service"
                    value={item}
                    checked={service === item}
                    onSelect={setService}
                    required
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="contact-row" aria-labelledby="contact-budget">
        <legend id="contact-budget" className="contact-question font-heading">
          Presupuesto estimado
        </legend>

        <div className="contact-options">
          {BUDGET_OPTIONS.map((item) => (
            <Option
              key={item}
              name="budget"
              value={item}
              checked={budget === item}
              onSelect={setBudget}
            />
          ))}
        </div>
      </fieldset>

      <div className="contact-row contact-message">
        <label
          htmlFor="contact-message"
          className="contact-question font-heading"
        >
          <span>
            <RequiredText>¿Qué necesitás resolver?</RequiredText>
          </span>
        </label>

        <div className="contact-message-field">
          {/* Apoyada en el borde del campo, mirando lo que se escribe. */}
          <span className="contact-face" aria-hidden="true">
            <MascotaTrama mirada={isTooShort ? "duda" : "campo"} />
          </span>

          <textarea
            id="contact-message"
            name="message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setIsTooShort(false);

              if (error) {
                setError("");
              }
            }}
            onInvalid={handleInvalidMessage}
            rows={4}
            required
            minLength={10}
            maxLength={2000}
            placeholder="Contanos qué hace tu negocio u organización, qué proyecto tenés en mente o qué te gustaría mejorar. No hace falta que tengas todo definido."
            className="contact-field"
          />

          <p className="contact-count">{message.length}/2000</p>
        </div>
      </div>

      <div className="contact-row contact-submit">
        <div>
          {error && (
            <div className="contact-error">
              <p role="alert" aria-live="assertive">
                {error}
              </p>
              <a
                href={whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enviar directamente por WhatsApp
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="home-button"
          >
            {isSubmitting ? "Enviando..." : "Enviar consulta"}
          </button>

          <p className="contact-privacy">
            La información enviada se utiliza únicamente para responder tu
            consulta y evaluar el proyecto.
          </p>
        </div>
      </div>
    </form>
  );
};
