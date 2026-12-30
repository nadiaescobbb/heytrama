export const SITE_URL = "https://www.heytrama.com";
export const SITE_NAME = "HeyTrama";
export const CONTACT_EMAIL = "tramapriv@gmail.com";
/** Imagen que muestran WhatsApp y las redes al compartir un enlace. */
export const SHARE_IMAGE = `${SITE_URL}/assets/compartir.png`;
export const INSTAGRAM_URL = "https://instagram.com/heytrama";

export type SeoRouteKey =
  | "/"
  | "/diseno-desarrollo-web"
  | "/software-aplicaciones"
  | "/proyectos";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  ogDescription?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
};

export type RouteSeoConfig = {
  path: SeoRouteKey;
  title: string;
  description: string;
  priority: string;
  breadcrumbLabel?: string;
  service?: {
    name: string;
    serviceType: string;
    description: string;
  };
};

export const ROUTE_SEO: Record<SeoRouteKey, RouteSeoConfig> = {
  "/": {
    path: "/",
    title: "Diseño y desarrollo de páginas web en Argentina | HeyTrama",
    description:
      "Diseñamos y desarrollamos páginas web, tiendas online y software a medida para negocios y profesionales de Argentina. Contanos qué necesitás resolver.",
    priority: "1.0",
  },
  "/diseno-desarrollo-web": {
    path: "/diseno-desarrollo-web",
    title: "Diseño de páginas web y tiendas online | HeyTrama",
    description:
      "Diseño de páginas web, landing pages, tiendas y catálogos online, y rediseño de sitios para negocios y profesionales de Argentina.",
    priority: "0.9",
    breadcrumbLabel: "Diseño y desarrollo web",
    service: {
      name: "Diseño y desarrollo web",
      serviceType: "Diseño y desarrollo web",
      description:
        "Sitios web, landing pages, tiendas y catálogos online, rediseño y optimización web y desarrollo de interfaces.",
    },
  },
  "/software-aplicaciones": {
    path: "/software-aplicaciones",
    title: "Desarrollo de software a medida y apps web | HeyTrama",
    description:
      "Desarrollo de software a medida, aplicaciones web, sistemas internos y plataformas educativas para negocios y organizaciones de Argentina.",
    priority: "0.9",
    breadcrumbLabel: "Software y aplicaciones",
    service: {
      name: "Software y aplicaciones",
      serviceType: "Desarrollo de software y aplicaciones web",
      description:
        "Aplicaciones web, sistemas y herramientas internas, software a medida, plataformas educativas (LMS) y productos digitales interactivos.",
    },
  },
  "/proyectos": {
    path: "/proyectos",
    title: "Proyectos de diseño web y desarrollo | HeyTrama",
    description:
      "Mirá el sitio de Cuore, joyería y relojería en Río Grande: joyas, relojes, taller y compra de oro, con consultas por WhatsApp.",
    priority: "0.8",
    breadcrumbLabel: "Proyectos",
  },
};

export const NOT_FOUND_SEO = {
  title: "Página no encontrada | HeyTrama",
  description: "La página que buscás no existe o ya no está disponible.",
};

export const buildStructuredData = (
  config: RouteSeoConfig,
): Record<string, unknown> => {
  const url =
    config.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${config.path}`;

  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL],
    areaServed: {
      "@type": "Country",
      name: "Argentina",
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "es-AR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: config.title,
    description: config.description,
    inLanguage: "es-AR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };

  const graph: Record<string, unknown>[] = [organization, website, webPage];

  if (config.breadcrumbLabel) {
    const breadcrumbId = `${url}#breadcrumb`;
    webPage.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: config.breadcrumbLabel,
          item: url,
        },
      ],
    });
  }

  if (config.service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: config.service.name,
      serviceType: config.service.serviceType,
      description: config.service.description,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "Argentina",
      },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

const setMeta = (
  selector: string,
  attribute: "content" | "href",
  value: string,
) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    const match = selector.match(/^(meta|link)\[(name|property|rel)="([^"]+)"\]$/);

    if (!match) {
      throw new Error(`Unsupported SEO selector: ${selector}`);
    }

    element = document.createElement(match[1]);
    element.setAttribute(match[2], match[3]);
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
};

const setJsonLd = (data: Record<string, unknown>) => {
  const existing = document.head.querySelectorAll(
    'script[type="application/ld+json"]',
  );
  let target = existing[0] as HTMLScriptElement | undefined;

  if (!target) {
    target = document.createElement("script");
    target.type = "application/ld+json";
    document.head.appendChild(target);
  } else if (existing.length > 1) {
    for (let i = 1; i < existing.length; i += 1) {
      existing[i].remove();
    }
  }

  target.textContent = JSON.stringify(data);
};

export const setSeo = ({
  title,
  description,
  path = "/",
  image = SHARE_IMAGE,
  imageAlt = "Primero entendemos el problema. HeyTrama.",
  ogDescription,
  noindex = false,
  jsonLd,
}: SeoInput) => {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  document.title = title;

  setMeta('meta[name="description"]', "content", description);
  setMeta(
    'meta[name="robots"]',
    "content",
    noindex ? "noindex,follow" : "index,follow",
  );
  setMeta('link[rel="canonical"]', "href", url);

  setMeta('meta[property="og:title"]', "content", title);
  setMeta(
    'meta[property="og:description"]',
    "content",
    ogDescription || description,
  );
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[property="og:type"]', "content", "website");
  setMeta('meta[property="og:site_name"]', "content", "HeyTrama");
  setMeta('meta[property="og:image"]', "content", image);
  setMeta('meta[property="og:image:alt"]', "content", imageAlt);
  setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
  setMeta('meta[name="twitter:image"]', "content", image);
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('meta[name="twitter:description"]', "content", description);

  if (jsonLd) {
    setJsonLd(jsonLd);
  }
};
