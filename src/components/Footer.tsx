import { Link, useNavigate } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { waLink } from "@/data/projects";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/lib/seo";

const CONTACT_LINKS = [
  {
    label: "WhatsApp",
    href: waLink("Hola, vi HeyTrama y quiero contarles sobre mi proyecto."),
  },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "Instagram", href: INSTAGRAM_URL },
];

const SITE_LINKS = [
  { label: "Proyectos", to: "/proyectos" },
  { label: "Servicios", to: "/#servicios" },
  { label: "Cómo trabajamos", to: "/#proceso" },
  { label: "Preguntas", to: "/#preguntas" },
];

const SERVICE_LINKS = [
  { label: "Diseño y desarrollo web", to: "/diseno-desarrollo-web" },
  { label: "Software y aplicaciones", to: "/software-aplicaciones" },
];

export const Footer = () => {
  const navigate = useNavigate();

  const handleHashClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    event.preventDefault();
    navigate(to);

    window.setTimeout(() => {
      document
        .getElementById(to.slice(to.indexOf("#") + 1))
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <footer className="site-footer heytrama-visual-scope">
      <Link to="/" aria-label="heytrama, inicio" className="footer-brand">
        <BrandMark inverted />
        <span className="footer-name">
          <PuzzlePiece
            width={138}
            left="socket"
            className="fill-[var(--heytrama-piece-dark)]"
          />
          <span className="relative">heytrama</span>
        </span>
      </Link>

      <div className="footer-main">
        <p className="footer-lead">También podés escribirnos por acá.</p>
        <ul className="footer-contact font-heading">
          {CONTACT_LINKS.map(({ label, href }) => {
            const newTab = !href.startsWith("mailto:");

            return (
              <li key={label}>
                <a
                  href={href}
                  target={newTab ? "_blank" : undefined}
                  rel={newTab ? "noopener noreferrer" : undefined}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <nav aria-label="Pie de página" className="footer-links">
          <ul>
            {SITE_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={
                    to.includes("#")
                      ? (event) => handleHashClick(event, to)
                      : undefined
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {SERVICE_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer-end">
        <p>© {new Date().getFullYear()} heytrama</p>
        <button type="button" onClick={scrollToTop}>
          Volver arriba
        </button>
      </div>
    </footer>
  );
};
