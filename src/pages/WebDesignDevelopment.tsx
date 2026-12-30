import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

/** De menor a mayor: cada tipo de sitio contiene al anterior. */
const SITE_SIZES = [
  {
    name: "Landing page",
    body: "Una página alcanza para una sola oferta.",
  },
  {
    name: "Sitio institucional",
    body: "Sumás páginas cuando hay que explicar qué hacés y quiénes son.",
  },
  {
    name: "Catálogo digital",
    body: "Sumás productos cuando hay para elegir y el precio se conversa.",
  },
  {
    name: "Tienda online",
    body: "Sumás el pago cuando los precios están definidos y el stock, en orden.",
  },
] as const;

const STARTING_POINTS = [
  {
    title: "Si con una página alcanza, hacemos una página.",
    body: "Preferimos un sitio chico que se entienda antes que uno grande a medio llenar.",
  },
  {
    title: "Si ya tenés sitio, partimos de lo que sirve.",
    body: "Revisamos contenidos, velocidad y lectura en el celular, y rehacemos solo lo necesario.",
  },
  {
    title: "Si ya tenés el diseño, lo construimos.",
    body: "Tuyo o de otro equipo, para celular, tablet y computadora.",
  },
] as const;

const WEB_QUESTIONS = [
  {
    question: "¿Cuánto cuesta una página web?",
    answer:
      "Depende del tamaño: no es lo mismo una landing page que una tienda online. Te pasamos el presupuesto después de una charla.",
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "No hace falta tener todo armado. Con saber qué hace tu negocio y qué querés lograr, definimos juntos qué páginas lleva y qué va en cada una.",
  },
  {
    question: "¿El sitio queda preparado para Google?",
    answer:
      "Sí. Configuramos los títulos, las descripciones y los datos que leen los buscadores. El puesto en los resultados no lo puede garantizar nadie.",
  },
  {
    question: "¿Trabajan en toda la Argentina?",
    answer:
      "Sí, con negocios, profesionales y organizaciones de todo el país. También en remoto con otros países.",
  },
] as const;

export default function WebDesignDevelopment() {
  const [menuOpen, setMenuOpen] = useState(false);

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
    <div className="service-page web-page heytrama-visual-scope">
      <Nav
        variant="home"
        tone="piece"
        open={menuOpen}
        onOpenChange={setMenuOpen}
      />

      <main>
        <section className="web-hero">
          <h1 className="font-heading">
            <span>Un sitio</span> <span>del tamaño</span>{" "}
            <span>de tu negocio</span>
          </h1>
          <div className="web-hero-copy">
            <p>
              Diseñamos y desarrollamos páginas web en Argentina: landing pages,
              sitios institucionales, catálogos y tiendas online. Empezás con lo
              justo y crece por partes.
            </p>
            <Link to="/#contacto" className="home-button">
              Contar mi proyecto
            </Link>
          </div>
        </section>

        <section aria-label="Tipos de páginas web" className="web-sizes">
          <ul>
            {SITE_SIZES.map(({ name, body }) => (
              <li key={name}>
                <h2 className="font-heading">{name}</h2>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="Desde dónde empezamos"
          className="web-starts home-section"
        >
          {STARTING_POINTS.map(({ title, body }) => (
            <div key={title}>
              <h2 className="font-heading">{title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </section>

        <section
          aria-labelledby="preguntas-web"
          className="web-questions home-section"
        >
          <h2 id="preguntas-web" className="font-heading">
            Preguntas sobre páginas web
          </h2>
          <dl>
            {WEB_QUESTIONS.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-heading">{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="service-closing">
          <h2 className="font-heading">
            ¿Qué debería pasar en tu sitio que hoy no pasa?
          </h2>
          <Link to="/#contacto" className="home-button">
            Contar mi proyecto
          </Link>
          <p>
            <Link to="/software-aplicaciones">
              ¿Necesitás una aplicación o un sistema?
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
