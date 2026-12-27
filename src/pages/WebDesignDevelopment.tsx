import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ServiceFaq, type FaqItem } from "@/components/ServiceFaq";
import { waLink } from "@/data/projects";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const PROBLEMS_SOLVED = [
  {
    title: "Información desordenada o poco clara",
    body: "Cuando un cliente entra a un sitio y no entiende qué ofrecés ni cómo contactarte, abandona la página. Organizamos la estructura y los contenidos para que tu propuesta se entienda rápido.",
  },
  {
    title: "Consultas repetitivas por falta de detalle",
    body: "Un sitio web bien estructurado responde las dudas habituales sobre tus servicios, productos o forma de trabajo antes de que la persona escriba.",
  },
  {
    title: "Sitios antiguos o difíciles de usar desde el celular",
    body: "Revisamos la navegación, la velocidad de carga y la lectura en pantallas chicas para que el sitio funcione correctamente en cualquier dispositivo.",
  },
  {
    title: "Catálogos dispersos en PDF o redes sociales",
    body: "Centralizamos tu oferta en un catálogo digital o tienda online propia, con categorías claras y un canal directo para consultar o comprar.",
  },
] as const;

const WEB_SERVICES = [
  {
    id: "01",
    title: "Sitios web y landing pages",
    body: "Diseño y desarrollo de páginas web institucionales y landing pages enfocadas en presentar tu negocio, explicar tus servicios y facilitar las consultas de clientes.",
  },
  {
    id: "02",
    title: "Tiendas y catálogos online",
    body: "Estructuramos tus productos por categorías para que tus clientes puedan recorrer el catálogo digital, consultar por WhatsApp o completar una compra online.",
  },
  {
    id: "03",
    title: "Rediseño y optimización de sitios web",
    body: "Evaluamos tu sitio actual, reorganizamos la arquitectura de contenidos y mejoramos la interfaz, el rendimiento y la estructura técnica para buscadores.",
  },
  {
    id: "04",
    title: "Desarrollo de interfaces web",
    body: "Programamos en código limpio diseños propios o realizados por otros equipos, cuidando la fidelidad visual, la accesibilidad y el comportamiento responsive.",
  },
] as const;

const FORMAT_DIFFERENCES = [
  {
    type: "Landing page",
    purpose: "Presentar una oferta concreta, un servicio o una campaña en una sola página.",
    when: "Conviene cuando necesitás explicar una propuesta específica y dirigir al visitante hacia una acción puntual, como completar un formulario o escribir por WhatsApp.",
  },
  {
    type: "Sitio institucional",
    purpose: "Presentar el negocio, sus áreas de trabajo, proyectos realizados y vías de contacto en varias páginas.",
    when: "Conviene cuando ofrecés distintos servicios o necesitás explicar con profundidad qué hacés, cómo trabajás y por qué elegirte.",
  },
  {
    type: "Catálogo digital",
    purpose: "Mostrar productos organizados por categorías, con ficha de detalle y consulta directa sin carrito de pagos.",
    when: "Conviene cuando vendés productos con asesoramiento previo, precios variables o entregas coordinadas directamente con el cliente.",
  },
  {
    type: "Tienda online",
    purpose: "Permitir que el cliente seleccione productos, calcule el pedido y complete la compra desde el sitio.",
    when: "Conviene cuando tenés precios definidos, stock organizado y querés automatizar la toma de pedidos.",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    name: "Entender",
    body: "Conversamos sobre tu negocio, qué necesitás resolver y qué tipo de personas visitan o buscan tus servicios.",
  },
  {
    step: "02",
    name: "Estructurar",
    body: "Definimos qué páginas y secciones va a tener el sitio, qué contenido va en cada una y cómo se conectan entre sí.",
  },
  {
    step: "03",
    name: "Diseñar",
    body: "Diseñamos las pantallas en escritorio y celular para revisar la jerarquía visual, la lectura y la navegación antes de programar.",
  },
  {
    step: "04",
    name: "Desarrollar",
    body: "Programamos el sitio, configuramos los metadatos SEO técnicos, probamos formularios y enlaces, y lo dejamos listo para publicar.",
  },
] as const;

const WEB_FAQS: readonly FaqItem[] = [
  {
    q: "¿Qué necesito para empezar un sitio web?",
    body: "No hace falta tener todo armado. Con que nos cuentes qué hace tu negocio y qué querés lograr, te ayudamos a definir la estructura y el alcance antes de diseñar.",
  },
  {
    q: "¿Hacen rediseños de sitios que ya están publicados?",
    body: "Sí. Podemos revisar tu sitio actual para detectar problemas de claridad, navegación, velocidad o estructura SEO y plantear una nueva versión más ordenada.",
  },
  {
    q: "¿Los sitios funcionan bien en celulares y computadoras?",
    body: "Sí. Todo el diseño y desarrollo de páginas web se prueba en resoluciones de escritorio, tablet y celular para asegurar una lectura cómoda y navegación accesible.",
  },
  {
    q: "¿Trabajan únicamente en Argentina?",
    body: "Trabajamos desde Argentina para negocios, profesionales y organizaciones de todo el país y también en modalidad remota con clientes de otros países.",
  },
];

export default function WebDesignDevelopment() {
  useEffect(() => {
    const seo = ROUTE_SEO["/diseno-desarrollo-web"];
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
                Diseño y desarrollo web
              </p>
              <h1 className="mt-5 font-heading text-4xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Sitios web claros para presentar tu negocio y generar consultas reales.
              </h1>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-foreground/80 md:text-lg">
                En HeyTrama realizamos diseño y desarrollo web en Argentina y de
                forma remota. Creamos sitios institucionales, landing pages,
                catálogos digitales y tiendas online pensadas para que tus
                clientes entiendan qué ofrecés y puedan contactarte sin fricciones.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href={waLink(
                    "Hola, quiero consultar por diseño y desarrollo web.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-primary-cta"
                >
                  <span>Consultar por un sitio web</span>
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

        {/* 2. Qué problemas resuelve */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Qué resuelve
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Para qué sirve una página web bien estructurada.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {PROBLEMS_SOLVED.map((item) => (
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

        {/* 3. Servicios disponibles */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Servicios web
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Qué podemos diseñar y desarrollar.
              </h2>
            </div>

            <div className="divide-y divide-[var(--heytrama-neutral-200)] border-t border-b border-[var(--heytrama-neutral-200)]">
              {WEB_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[var(--heytrama-neutral-600)]">
                      {service.id}
                    </span>
                    <h3 className="font-heading text-xl font-medium tracking-tight text-foreground md:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <p className="md:col-span-7 font-sans text-base leading-relaxed text-foreground/80">
                    {service.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Diferencias entre formatos */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Cómo elegir
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Diferencias entre landing page, sitio institucional, catálogo y tienda online.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {FORMAT_DIFFERENCES.map((item) => (
                <article
                  key={item.type}
                  className="rounded-[20px] border border-[var(--heytrama-neutral-200)] bg-[var(--heytrama-neutral-100)] p-8"
                >
                  <h3 className="font-heading text-2xl font-medium tracking-tight text-foreground">
                    {item.type}
                  </h3>
                  <p className="mt-4 font-sans text-base leading-relaxed text-foreground">
                    {item.purpose}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-foreground/75 md:text-base">
                    {item.when}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Proceso de trabajo */}
        <section className="py-20 md:py-28 border-b border-[var(--heytrama-neutral-200)]">
          <div className="container-trama">
            <div className="max-w-2xl mb-12 md:mb-16">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
                Proceso de trabajo
              </p>
              <h2 className="h-section mt-4 font-normal text-foreground">
                Cómo trabajamos cada proyecto web.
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

        {/* 6. Preguntas frecuentes específicas */}
        <ServiceFaq
          id="preguntas-web"
          title="Dudas frecuentes sobre diseño y desarrollo web."
          items={WEB_FAQS}
        />

        {/* 7. CTA de contacto */}
        <section className="bg-[var(--heytrama-charcoal)] py-20 text-[var(--heytrama-bone)] md:py-28">
          <div className="container-trama">
            <div className="max-w-2xl">
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-white/70">
                Siguiente paso
              </p>
              <h2 className="mt-4 font-heading text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Contanos qué necesitás construir o mejorar en tu sitio web.
              </h2>
              <p className="mt-5 font-sans text-base leading-relaxed text-white/80 md:text-lg">
                Revisamos tu necesidad y definimos qué formato y alcance
                conviene para tu negocio.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  to="/#contacto"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 font-mono text-sm font-medium uppercase tracking-[0.01em] text-foreground transition-opacity hover:opacity-90"
                >
                  Enviar consulta
                </Link>

                <Link
                  to="/software-aplicaciones"
                  className="font-sans text-[15px] font-medium text-white/85 underline underline-offset-4 hover:text-white transition-colors md:text-base"
                >
                  Ver área de software y aplicaciones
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
