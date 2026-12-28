import { useEffect } from "react";
import { Reveal } from "@/components/Reveal";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import Metodologia from "@/components/Metodologia";
import { Preguntas } from "@/components/Preguntas";
import { ServicesStack } from "@/components/ServicesStack";
import { FeaturedProject } from "@/components/FeaturedProject";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const Index = () => {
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

      <Preguntas />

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