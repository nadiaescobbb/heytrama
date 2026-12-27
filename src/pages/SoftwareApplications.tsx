import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ServiceFaq, type FaqItem } from "@/components/ServiceFaq";
import { waLink } from "@/data/projects";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const SOFTWARE_PROBLEMS = [
  {
    title: "Procesos apoyados en planillas dispersas",
    body: "Cuando la operación diaria depende de múltiples archivos manuales, se multiplican los errores y se pierde trazabilidad. Un sistema propio centraliza la información en un solo lugar.",
  },
  {
    title: "Tareas repetitivas que consumen tiempo",
    body: "Automatizamos flujos internos, carga de datos, generación de reportes y validaciones para que el equipo dedique tiempo a tareas de mayor valor.",
  },
  {
    title: "Herramientas genéricas que no se adaptan al negocio",
    body: "Cuando las plataformas estándar obligan a cambiar la forma de trabajar, el software a medida permite construir exactamente las pantallas, reglas y permisos necesarios.",
  },
  {
    title: "Ideas digitales que necesitan una primera versión",
    body: "Antes de invertir en un desarrollo complejo, definimos el alcance mínimo útil para validar la aplicación web con usuarios reales.",
  },
] as const;

const SOFTWARE_CAPABILITIES = [
  {
    id: "01",
    title: "Aplicaciones web",
    body: "Aplicaciones accesibles desde el navegador para clientes, equipos o comunidades, con interfaces claras, cuentas de usuario, paneles de administración e integración con servicios externos.",
  },
  {
    id: "02",
    title: "Sistemas y herramientas internas",
    body: "Sistemas de gestión operativa, tableros de seguimiento, carga de pedidos, control de stock o herramientas internas diseñadas según la rutina real de trabajo de cada organización.",
  },
  {
    id: "03",
    title: "Software a medida",
    body: "Desarrollo de software específico cuando una necesidad no se resuelve con herramientas estándar. Definimos la arquitectura, los datos y los flujos de trabajo desde cero.",
  },
  {
    id: "04",
    title: "Plataformas educativas (LMS) y productos digitales interactivos",
    body: "Dentro de nuestra capacidad técnica en desarrollo de aplicaciones web, diseñamos y desarrollamos plataformas para cursos, aulas virtuales, seguimiento de contenidos y productos digitales interactivos. El alcance se define caso por caso según las necesidades de cada proyecto.",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    name: "Entender",
    body: "Relevamos cómo trabaja hoy tu negocio u organización, dónde están los cuellos de botella y qué problema debe resolver el sistema.",
  },
  {
    step: "02",
    name: "Estructurar",
    body: "Definimos módulos, roles de usuario, flujos principales y qué funcionalidades entran en la primera versión.",
  },
  {
    step: "03",
    name: "Diseñar",
    body: "Prototipamos pantallas y recorridos para validar que la herramienta sea simple de operar antes de escribir el código final.",
  },
  {
    step: "04",
    name: "Desarrollar",
    body: "Programamos la aplicación, conectamos bases de datos o APIs necesarias y comprobamos su funcionamiento antes de la entrega.",
  },
] as const;

const SOFTWARE_FAQS: readonly FaqItem[] = [
  {
    q: "¿HeyTrama desarrolla software además de sitios web?",
    body: "Sí. Además de diseño y desarrollo web, desarrollamos aplicaciones web, sistemas de gestión, herramientas internas y software a medida.",
  },
  {
    q: "¿Conviene empezar por una primera versión o por el sistema completo?",
    body: "En muchos proyectos conviene comenzar por una primera versión enfocada en las funciones esenciales. Eso permite probar el uso real y seguir ampliando sobre una base sólida.",
  },
  {
    q: "¿Se puede definir y diseñar el sistema antes de programarlo?",
    body: "Sí. Podemos trabajar primero en la definición funcional, los flujos de pantalla y el prototipo navegable antes de pasar a la etapa de programación.",
  },
  {
    q: "¿Trabajan con empresas y organizaciones de Argentina y otros países?",
    body: "Sí. Trabajamos en Argentina y en modalidad remota con negocios, profesionales y organizaciones de otros países.",
  },
];

export default function SoftwareApplications() {
  useEffect(() => {
    const seo = ROUTE_SEO["/software-aplicaciones"];
    setSeo({
      title: seo.title,
      description: seo.description,
      path: seo.path,
      jsonLd: buildStructuredData(seo),
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--heytrama-bone)] text-foreground selection:bg-[hsl(var(--accent))] selection:text-white heytrama-visual-scope">
      <Nav />

      <main>
        {/* 1. Hero */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-3xl">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-neutral-600)]">
                Software y aplicaciones
              </p>
              <h1 className="mt-5 font-heading text-4xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Aplicaciones web y software a medida para resolver necesidades concretas.
              </h1>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-foreground/80 md:text-lg">
                En HeyTrama no solo diseñamos sitios web: también desarrollamos
                aplicaciones web, sistemas de gestión y herramientas internas
                para negocios y organizaciones que necesitan ordenar procesos o
                construir un producto digital propio.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href={waLink(
                    "Hola, quiero consultar por desarrollo de software o una aplicación.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-primary-cta"
                >
                  <span>Consultar por software o app</span>
                </a>

                <Link
                  to="/#contacto"
                  className="font-sans text-[15px] font-medium text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors md:text-base"
                >
                  Completar el formulario
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Qué problemas resuelve el desarrollo de software */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Qué resuelve
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Cuándo tiene sentido desarrollar software propio.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {SOFTWARE_PROBLEMS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[20px] border border-[var(--heytrama-neutral-200)] bg-[var(--heytrama-neutral-100)] p-8"
                >
                  <h3 className="font-heading text-xl font-medium tracking-tight text-foreground md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-sans text-base leading-relaxed text-foreground/80">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3, 4, 5, 6. Aplicaciones web, Sistemas internos, Software a medida, LMS e interactivos */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Alcance de desarrollo
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Qué tipos de software desarrollamos.
              </h2>
            </div>

            <div className="divide-y divide-[var(--heytrama-neutral-200)] border-t border-b border-[var(--heytrama-neutral-200)]">
              {SOFTWARE_CAPABILITIES.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[var(--heytrama-neutral-600)]">
                      {item.id}
                    </span>
                    <h3 className="font-heading text-xl font-medium tracking-tight text-foreground md:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="md:col-span-7 font-sans text-base leading-relaxed text-foreground/80">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Proceso de definición, diseño y desarrollo */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Proceso de trabajo
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Definición, diseño y desarrollo paso a paso.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="flex flex-col justify-between rounded-[20px] border border-[var(--heytrama-neutral-200)] bg-[var(--heytrama-neutral-100)] p-6 md:p-8"
                >
                  <div>
                    <span className="font-mono text-xs text-[var(--heytrama-neutral-600)]">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-medium text-foreground">
                      {item.name}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-foreground/80 md:text-base">
                      {item.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Preguntas frecuentes específicas */}
        <ServiceFaq
          id="preguntas-software"
          title="Dudas frecuentes sobre software y aplicaciones."
          items={SOFTWARE_FAQS}
        />

        {/* 9. CTA de contacto */}
        <section className="bg-[var(--heytrama-charcoal)] py-20 text-[var(--heytrama-bone)] md:py-28">
          <div className="container-trama">
            <div className="max-w-2xl">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-white/70">
                Siguiente paso
              </p>
              <h2 className="mt-4 font-heading text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Contanos qué proceso querés ordenar o qué aplicación necesitás construir.
              </h2>
              <p className="mt-5 font-sans text-base leading-relaxed text-white/80 md:text-lg">
                Analizamos el problema, ordenamos el alcance y definimos una
                propuesta de trabajo acorde a tu necesidad.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  to="/#contacto"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 font-mono text-sm font-medium uppercase tracking-[0.01em] text-foreground transition-opacity hover:opacity-90"
                >
                  Enviar consulta
                </Link>

                <Link
                  to="/diseno-desarrollo-web"
                  className="font-sans text-[15px] font-medium text-white/85 underline underline-offset-4 hover:text-white transition-colors md:text-base"
                >
                  Ver área de diseño y desarrollo web
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer showIntro={false} />
    </div>
  );
}
