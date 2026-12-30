import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LargeTongue, Socket, Tongue } from "@/components/PuzzlePiece";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const CUORE_URL = "https://www.cuorejoyeriayrelojeria.com/";

interface ShotProps {
  name: string;
  alt: string;
  /** Desde este ancho entra la captura de escritorio. */
  desktopFrom?: number;
  /** `false` si la misma captura sirve para tablet y escritorio. */
  tablet?: boolean;
  eager?: boolean;
}

const Shot = ({
  name,
  alt,
  desktopFrom = 1200,
  tablet = true,
  eager = false,
}: ShotProps) => (
  <picture className={`project-shot project-shot-${name}`}>
    <source
      media={`(min-width: ${tablet ? desktopFrom : 700}px)`}
      srcSet={`/assets/cuore-${name}.webp`}
    />
    {tablet && (
      <source
        media="(min-width: 700px)"
        srcSet={`/assets/cuore-${name}-tablet.webp`}
      />
    )}
    <img
      src={`/assets/cuore-${name}-celular.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  </picture>
);

export default function Projects() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const seo = ROUTE_SEO["/proyectos"];
    setSeo({
      title: seo.title,
      description: seo.description,
      path: seo.path,
      jsonLd: buildStructuredData(seo),
    });
  }, []);

  return (
    <div className="projects-page heytrama-visual-scope">
      <Nav variant="home" open={menuOpen} onOpenChange={setMenuOpen} />

      <main>
        <h1 className="projects-title font-heading">Proyectos</h1>

        <section aria-labelledby="cuore" className="project-case">
          <div className="project-case-intro">
            <h2 id="cuore" className="font-heading">
              Cuore
            </h2>
            <div>
              <p>Joyería y relojería en Río Grande</p>
              <p>
                El sitio reúne la joyería, la relojería, el taller y la compra
                de oro. Cada pieza se consulta por WhatsApp.
              </p>
            </div>
          </div>

          <div className="project-main">
            <Shot
              name="joyeria"
              alt="Página de joyería del sitio de Cuore, con joyas y filtros por tipo de pieza"
              desktopFrom={1000}
              eager
            />
            <a
              href={CUORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="project-visit font-heading"
            >
              <svg
                aria-hidden="true"
                width="1"
                height="1"
                className="project-visit-tongue"
              >
                <g>
                  <Socket />
                  <Tongue />
                </g>
              </svg>
              Visitar el sitio
            </a>
          </div>

          <div className="project-watches">
            <Shot
              name="relojeria"
              alt="Relojes Casio en el sitio de Cuore, cada uno con su enlace para consultar"
            />
            <div className="project-note">
              <h3 className="font-heading">Relojería</h3>
              <p>
                Los Casio están ordenados por línea y cada reloj tiene su
                propia consulta.
              </p>
            </div>
          </div>

          <div className="project-pair">
            <div className="project-workshop">
              <Shot
                name="taller"
                alt="Página del taller de joyería en el sitio de Cuore"
              />
              <div className="project-note">
                <h3 className="font-heading">Taller</h3>
                <p>
                  Arreglar una joya, hacer una nueva o cambiar la pila del
                  reloj.
                </p>
              </div>
            </div>

            <div className="project-gold">
              <Shot
                name="oro"
                alt="Página de compra de oro de Cuore en un celular"
                tablet={false}
              />
              <div className="project-note">
                <h3 className="font-heading">Compra de oro</h3>
                <p>Qué piezas compran, cómo las tasan y cuándo pagan.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="projects-join">
          <section aria-labelledby="entrea" className="projects-current">
            <h2 id="entrea" className="font-heading">
              Entrea
            </h2>
            <div>
              <p className="font-heading">Agenda de actividades gratis</p>
              <p>En desarrollo</p>
            </div>
            <LargeTongue className="projects-tongue" />
          </section>

          <section aria-labelledby="tu-proyecto" className="projects-next">
            <h2 id="tu-proyecto" className="font-heading">
              Acá entra el tuyo
            </h2>
            <Link to="/#contacto" className="home-button">
              Contar mi proyecto
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
