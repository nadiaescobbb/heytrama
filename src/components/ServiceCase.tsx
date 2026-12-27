import type { Service } from "@/data/services";

interface ServiceCaseProps {
  service: Service;
  short?: boolean;
}

/** Con un caso real va la evidencia; sin caso, la primera pregunta. */
export function ServiceCase({ service, short = false }: ServiceCaseProps) {
  const { caseStudy, question } = service;

  return caseStudy ? (
    <figure className="service-shot">
      <img
        src="/assets/cuore-inicio.webp"
        alt="Inicio del sitio de Cuore, joyería y relojería"
        width={1500}
        height={936}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{short ? caseStudy.shortCaption : caseStudy.caption}</figcaption>
    </figure>
  ) : (
    <div className="service-question">
      <p>Lo primero que te preguntamos</p>
      <p className="font-heading">{question}</p>
    </div>
  );
}
