import { useEffect } from "react";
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

      {/* Las secciones claras comparten un fondo continuo. */}
      <div className="light-sections heytrama-visual-scope">
        <Metodologia />
        <Preguntas />

        <section
          id="contacto"
          aria-label="Contacto"
          className="contact home-section heytrama-visual-scope"
        >
          <ContactForm />
        </section>
      </div>

      <Footer editorialHome />
    </div>
  );
};

export default Index;