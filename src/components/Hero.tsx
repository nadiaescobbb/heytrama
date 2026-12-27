import { useState } from "react";
import { MascotaHero } from "@/components/MascotaHero";
import { Nav } from "@/components/Nav";

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="inicio" className="hero heytrama-visual-scope">
      <Nav variant="home" open={menuOpen} onOpenChange={setMenuOpen} />

      <div className="hero-copy">
        <h1 className="hero-title font-heading">
          <span className="block">
            Primero entendemos <br />
            el problema.{" "}
          </span>
          <span className="mt-[0.42em] block">
            Después lo diseñamos <br />y lo desarrollamos.
          </span>
        </h1>
        <p className="hero-lead">
          Sitios web, aplicaciones y software para negocios y organizaciones.
        </p>
        <a href="#contacto" className="hero-cta">
          Contar mi proyecto
        </a>
      </div>

      <MascotaHero menuOpen={menuOpen} />
    </section>
  );
}
