declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type ContactEvent = "generate_lead" | "whatsapp_click" | "email_click";

/** Solo datos de la página o de la consulta: nunca nombre, correo, teléfono ni mensaje. */
export const trackEvent = (
  name: ContactEvent | "page_view",
  params: Record<string, string> = {},
) => {
  if (typeof window.gtag !== "function") return;

  try {
    window.gtag("event", name, params);
  } catch (error) {
    console.error("No se pudo registrar el evento:", error);
  }
};

/** Un solo control para todos los enlaces de contacto del sitio. */
export const trackContactClick = (event: MouseEvent) => {
  if (!(event.target instanceof Element)) return;

  const href = event.target.closest("a")?.getAttribute("href") ?? "";
  const page_path = window.location.pathname;

  if (href.startsWith("https://wa.me/")) {
    trackEvent("whatsapp_click", { page_path });
  } else if (href.startsWith("mailto:")) {
    trackEvent("email_click", { page_path });
  }
};
