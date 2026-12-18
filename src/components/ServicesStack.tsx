import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICE_AREAS = [
  {
    id: "01",
    title: "Diseño y desarrollo web",
    description:
      "Diseñamos y desarrollamos sitios web que presentan tu negocio, organizan tu oferta y facilitan el contacto con tus clientes.",
    services: [
      "Sitios web y landing pages",
      "Tiendas y catálogos online",
      "Rediseño y optimización de sitios web",
      "Desarrollo de interfaces web",
    ],
    ctaLabel: "Explorar diseño y desarrollo web",
    to: "/diseno-desarrollo-web",
  },
  {
    id: "02",
    title: "Software y aplicaciones",
    description:
      "Desarrollamos aplicaciones y sistemas digitales para resolver necesidades específicas, organizar procesos y crear nuevas herramientas de trabajo.",
    services: [
      "Aplicaciones web",
      "Sistemas y herramientas internas",
      "Software a medida",
      "Plataformas educativas (LMS)",
      "Productos digitales interactivos",
    ],
    ctaLabel: "Explorar software y aplicaciones",
    to: "/software-aplicaciones",
  },
] as const;

export function ServicesStack() {
  return (
    <section
      className="bg-[var(--heytrama-bone)] py-20 text-foreground md:py-28 heytrama-visual-scope"
      id="servicios"
      aria-labelledby="services-heading"
    >
      <div className="container-trama">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
            Servicios
          </p>
          <h2
            id="services-heading"
            className="h-section mt-4 font-normal text-foreground"
          >
            Qué podemos desarrollar
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-foreground/80 md:text-lg">
            Trabajamos en dos áreas que responden a distintas necesidades: desde
            construir una presencia web hasta desarrollar herramientas y sistemas
            específicos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="flex flex-col justify-between rounded-[20px] border border-[var(--heytrama-neutral-200)] bg-[var(--heytrama-neutral-100)] p-8 md:p-10"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.04em] text-[var(--heytrama-neutral-600)]">
                    Área {area.id}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  {area.title}
                </h3>

                <p className="mt-4 font-sans text-base leading-relaxed text-foreground/80">
                  {area.description}
                </p>

                <ul className="mt-8 divide-y divide-[var(--heytrama-neutral-200)] border-t border-b border-[var(--heytrama-neutral-200)]">
                  {area.services.map((service) => (
                    <li
                      key={service}
                      className="py-3.5 font-sans text-[15px] font-medium text-foreground md:text-base"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  to={area.to}
                  className="group inline-flex items-center gap-2.5 font-sans text-[15px] font-medium text-foreground transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:text-base"
                >
                  <span className="underline underline-offset-4 decoration-foreground/30 group-hover:decoration-foreground transition-colors">
                    {area.ctaLabel}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
