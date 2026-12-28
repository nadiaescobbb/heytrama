import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import Metodologia from "@/components/Metodologia";
import { ServicesStack } from "@/components/ServicesStack";
import { FeaturedProject } from "@/components/FeaturedProject";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const FAQS = [
  {
    q: "¿Qué tipo de proyectos desarrolla HeyTrama?",
    body: "Diseñamos y desarrollamos sitios web, tiendas online, catálogos digitales, aplicaciones y software a medida.",
  },
  {
    q: "¿Tengo que tener mi proyecto definido?",
    body: "No. Podemos ayudarte a ordenar la idea, identificar qué necesitás y definir el alcance antes de comenzar.",
  },
  {
    q: "¿Puedo contratar solamente el diseño?",
    body: "Sí. Podemos trabajar en la definición del proyecto, el diseño de interfaces y los prototipos sin que necesariamente continúe con el desarrollo.",
  },
  {
    q: "¿Trabajan con negocios y profesionales?",
    body: "Sí. Trabajamos con negocios, profesionales y organizaciones que necesitan desarrollar o mejorar una solución digital.",
  },
];

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const seo = ROUTE_SEO["/"];
    setSeo({
      title: seo.title,
      description: seo.description,
      path: seo.path,
      jsonLd: buildStructuredData(seo),
    });

    const hash = window.location.hash.slice(1);

    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[hsl(var(--accent))] selection:text-white overflow-x-clip">
      <Hero />
      <ServicesStack />
      <FeaturedProject />

      {/* ── METODOLOGÍA / NUESTRO PROCESO ─────────────────────── */}
      <Metodologia />

      {/* ── PREGUNTAS FRECUENTES ─────────────────────────────────── */}
      <section
        className="relative home-section home-section-joined bg-[var(--heytrama-bone)] heytrama-visual-scope"
        id="preguntas"
      >
        {/* Fondo sutil */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none heytrama-decorative-background">
          <div
            className="w-full h-full bg-cover bg-center opacity-20 mix-blend-multiply blur-[20px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_80%,transparent_100%)]"
            style={{ backgroundImage: "url('/faq-.avif')" }}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[720px] px-6">
          <Reveal>
            <div className="font-sans text-[15px] md:text-sm font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
              PREGUNTAS FRECUENTES
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="h-section mt-6 mb-16 md:mb-24 font-normal">
              Antes de empezar.
            </h2>
          </Reveal>

          {/* Acordeón de preguntas */}
          <div className="divide-y divide-border/40 border-t border-border/40">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              const triggerId = `faq-trigger-${i}`;
              const contentId = `faq-content-${i}`;
              const formattedIndex = String(i + 1).padStart(2, "0");

              return (
                <Reveal key={item.q} delay={i * 80}>
                  <div className="border-b border-border/40 last:border-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between py-7 md:py-9 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heytrama-charcoal)] rounded-sm transition-colors"
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="w-12 flex-shrink-0 font-heading text-[40px] font-normal leading-none text-[var(--heytrama-neutral-600)]">
                          {formattedIndex}
                        </span>

                        <h3
                          className={`font-heading text-xl md:text-2xl tracking-tight font-medium transition-colors duration-300 ${
                            isOpen
                              ? "text-[var(--heytrama-charcoal)]"
                              : "text-foreground group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                          }`}
                        >
                          {item.q}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center ml-4 font-sans text-xl font-light leading-none text-foreground/70 group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className="grid transition-[grid-template-rows,opacity] duration-300"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                        transitionTimingFunction:
                          "var(--ease-standard, cubic-bezier(0.2, 0, 0, 1))",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="text-base md:text-lg leading-relaxed text-foreground max-w-2xl font-light pt-1 pb-8 md:pb-10 pl-16 md:pl-[72px]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────────────── */}
      <section
        className="relative home-section bg-[var(--heytrama-bone)] heytrama-visual-scope"
        id="contacto"
      >
        {/* Fondos adaptativos */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none heytrama-decorative-background">
          <div
            className="w-full h-full bg-cover bg-center opacity-25 mix-blend-multiply blur-[15px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_100%)] md:hidden"
            style={{ backgroundImage: "url('/contact-portrait.avif')" }}
            aria-hidden="true"
          />
          <div
            className="hidden w-full h-full bg-cover bg-center opacity-25 mix-blend-multiply blur-[15px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_100%)] md:block"
            style={{ backgroundImage: "url('/contact-.avif')" }}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[720px] px-6">
          <Reveal>
            <div className="mb-12 md:mb-20">
              <span className="font-sans text-micro font-medium uppercase text-[var(--heytrama-charcoal)]">
                CONTACTO
              </span>
              <h2 className="h-section mt-6 leading-tight font-normal">
                Contanos qué necesitás resolver.
              </h2>
              <p className="mt-7 text-base leading-relaxed text-foreground/80">
                Compartinos tu idea o el problema que querés solucionar.
                Revisaremos la información para conocer mejor el proyecto y
                definir cómo podemos ayudarte.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>

        </div>
      </section>

      <Footer editorialHome />
    </div>
  );
};

export default Index;