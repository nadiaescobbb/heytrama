import { ArrowUp } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { waLink } from "@/data/projects";
import { Logo } from "@/components/Logo";

interface FooterProps {
  showIntro?: boolean;
  editorialHome?: boolean;
}

export const Footer = ({
  showIntro = true,
  editorialHome = false,
}: FooterProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHashClick = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);

    const hash = to.slice(to.indexOf("#"));
    window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <footer
      className={`${editorialHome ? "heytrama-visual-scope bg-[var(--heytrama-charcoal)] text-[var(--heytrama-bone)]" : "bg-foreground text-white"} pt-20 md:pt-28 pb-12 overflow-hidden`}
    >
      <div className="container-trama">
        <Link to="/" className="mb-12 inline-flex items-center gap-3 text-white" aria-label="HeyTrama, inicio">
          <Logo size={32} alt="Isotipo de HeyTrama" />
          <span className="font-heading text-2xl">HeyTrama</span>
        </Link>
        {showIntro && (
          editorialHome ? (
            <div className="max-w-3xl space-y-3 pb-16 md:pb-24">
              <p className="font-mono text-micro uppercase tracking-[0.01em] text-white/70">
                Diseño y desarrollo web y software.
              </p>
              <p className="font-sans text-lg leading-relaxed text-white/80">
                Diseñamos y desarrollamos soluciones digitales a partir de
                necesidades concretas. Cada proyecto comienza por entender el
                problema y definir cómo resolverlo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-12 items-start gap-8 pb-16 lg:gap-12 md:pb-24">
              <div className="col-span-12 space-y-6 lg:col-span-7">
                <h2 className="max-w-2xl font-heading text-3xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  ¿Tenés un proyecto o una necesidad de negocio en mente?
                </h2>
                <div className="pt-4">
                  <a
                    href="mailto:tramapriv@gmail.com"
                    aria-label="Enviar correo directo a tramapriv@gmail.com"
                    className="group inline-flex items-center gap-3 font-sans text-2xl font-medium text-white transition-colors hover:text-white sm:text-3xl"
                  >
                    <span>tramapriv@gmail.com</span>
                  </a>
                </div>
              </div>
              <div className="col-span-12 space-y-4 lg:col-span-5 lg:pt-4">
                <span className="block font-mono text-[15px] font-medium uppercase tracking-[0.01em] text-white/70 md:text-sm">
                  Diseño y desarrollo web y software.
                </span>
                <p className="max-w-md font-sans text-[15px] font-normal leading-relaxed text-white/80 sm:text-base">
                  Diseñamos y desarrollamos soluciones digitales a partir de
                  necesidades concretas. Cada proyecto comienza por entender el
                  problema y definir cómo resolverlo.
                </p>
              </div>
            </div>
          )
        )}

        {/* Bloque Medio: Navegación organizada en 4 columnas */}
        <div className="grid grid-cols-12 gap-8 lg:gap-10 py-16 md:py-20 border-b border-white/10 font-sans">
          {/* Columna 1: Navegación */}
          <div className="col-span-6 sm:col-span-3 space-y-4">
            <span className="font-mono text-micro font-medium text-white/70 block">
              Navegación
            </span>
            <ul className="space-y-2.5 text-[15px] leading-relaxed font-medium md:text-base">
              <li>
                <Link
                  to="/"
                  onClick={() => {
                    if (pathname === "/") scrollToTop();
                  }}
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="text-white/90 hover:text-white transition-colors">
                  Proyectos
                </Link>
              </li>
              <li>
                <a href="/#servicios" onClick={(event) => handleHashClick(event, "/#servicios")} className="text-white/90 hover:text-white transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="/#proceso" onClick={(event) => handleHashClick(event, "/#proceso")} className="text-white/90 hover:text-white transition-colors">
                  Cómo trabajamos
                </a>
              </li>
              <li>
                <a href="/#preguntas" onClick={(event) => handleHashClick(event, "/#preguntas")} className="text-white/90 hover:text-white transition-colors">
                  Preguntas
                </a>
              </li>
              <li>
                <a href="/#contacto" onClick={(event) => handleHashClick(event, "/#contacto")} className="text-white/90 hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 2: Servicios */}
          <div className="col-span-6 sm:col-span-3 space-y-4">
            <span className="font-mono text-micro font-medium text-white/70 block">
              Servicios
            </span>
            <ul className="space-y-2.5 text-[15px] leading-relaxed font-medium text-white/80 md:text-base">
              <li>
                <Link to="/diseno-desarrollo-web" className="text-white/90 hover:text-white transition-colors">
                  Diseño y desarrollo web
                </Link>
              </li>
              <li>
                <Link to="/software-aplicaciones" className="text-white/90 hover:text-white transition-colors">
                  Software y aplicaciones
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="text-white/90 hover:text-white transition-colors">
                  Trabajo realizado
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className="col-span-6 sm:col-span-3 space-y-4">
            <span className="font-mono text-micro font-medium text-white/70 block">
              Contacto
            </span>
            <ul className="space-y-2.5 text-[15px] leading-relaxed font-medium md:text-base">
              <li>
                <a href="mailto:tramapriv@gmail.com" className="text-white/90 hover:text-white transition-colors">
                  Email directo: tramapriv@gmail.com
                </a>
              </li>
              <li>
                <a href={waLink("Hola, vi HeyTrama y quiero contarles sobre mi proyecto.")} target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-white transition-colors">
                  WhatsApp: +54 9 362 514-2700
                </a>
              </li>
              <li>
                <a href="/#contacto" onClick={(event) => handleHashClick(event, "/#contacto")} className="text-white/90 hover:text-white transition-colors">
                  Enviar formulario
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div className="col-span-6 sm:col-span-3 space-y-4">
            <span className="font-mono text-micro font-medium text-white/70 block">
              Redes
            </span>
            <ul className="space-y-2.5 text-[15px] leading-relaxed font-medium md:text-base">
              <li>
                <a
                  href="https://instagram.com/heytrama"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de HeyTrama"
                  className="text-white/90 hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bloque Inferior: Derechos de autor y botón Scroll Top */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 pr-16 font-mono text-micro text-white/70 border-t border-white/10 sm:pr-20">
          <div>© {year} HeyTrama. Todos los derechos reservados.</div>

          <div className="flex items-center gap-6">
            <span>Argentina</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Volver arriba en la página"
              className="inline-flex items-center gap-1 text-white hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll top</span>
              <ArrowUp aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
