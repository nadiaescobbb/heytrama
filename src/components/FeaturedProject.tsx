import { Socket, Tongue } from "@/components/PuzzlePiece";

const PROJECT_URL = "https://www.cuorejoyeriayrelojeria.com/";

export function FeaturedProject() {
  return (
    <section
      id="proyectos"
      className="featured-project heytrama-visual-scope"
    >
      <a
        href={PROJECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="featured-project-link"
      >
        <div className="featured-project-copy">
          <h2 className="font-heading">Cuore</h2>
          <p>Joyería y relojería en Río Grande</p>
        </div>
        <picture className="featured-project-piece">
          <source
            media="(min-width: 700px)"
            srcSet="/assets/cuore-buscando.webp"
          />
          <img
            src="/assets/cuore-celular.webp"
            alt="Sitio de Cuore, joyería y relojería"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="featured-project-row font-heading">
          <svg
            aria-hidden="true"
            width="1"
            height="1"
            className="featured-project-tongue"
          >
            <g>
              <Socket />
              <Tongue />
            </g>
          </svg>
          Ver el proyecto
        </div>
      </a>
    </section>
  );
}
