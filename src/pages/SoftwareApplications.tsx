import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { buildStructuredData, ROUTE_SEO, setSeo } from "@/lib/seo";

const GENERIC_WORDS = [
  "Registro creado",
  "Estado: pendiente",
  "Proceso finalizado",
] as const;

/** Las mismas tres pantallas, dichas como las dice cada equipo. */
const TRADES = [
  {
    name: "Taller mecánico",
    short: "Taller",
    words: ["Entró un auto.", "Falta el repuesto.", "Ya lo pueden buscar."],
  },
  {
    name: "Escuela de danza",
    short: "Danza",
    words: [
      "Se anotó Julia.",
      "Debe la cuota de mayo.",
      "Pasa al grupo del jueves.",
    ],
  },
  {
    name: "Veterinaria",
    short: "Veterinaria",
    words: ["Llegó Milo.", "Le toca la vacuna.", "Se va a casa."],
  },
] as const;

const SOFTWARE_QUESTIONS = [
  {
    question: "¿Qué tipo de software desarrollan?",
    answer:
      "Aplicaciones web para clientes, sistemas internos para equipos, software a medida y plataformas educativas.",
  },
  {
    question: "¿Cuánto cuesta un sistema a medida?",
    answer:
      "Depende del alcance. Empezamos con una etapa paga para definirlo y, si seguimos, se descuenta.",
  },
  {
    question: "¿Puede reemplazar nuestras planillas?",
    answer:
      "Sí. Un sistema propio reúne en un solo lugar los pedidos, el stock, el seguimiento y los reportes que hoy viven en archivos separados.",
  },
  {
    question: "¿Hay que hacer todo de una vez?",
    answer:
      "No. Suele convenir una primera versión con lo esencial, usarla y ampliarla después. Antes de programar armamos un prototipo que se puede recorrer.",
  },
] as const;

export default function SoftwareApplications() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trade, setTrade] = useState(0);

  useEffect(() => {
    const seo = ROUTE_SEO["/software-aplicaciones"];
    setSeo({
      title: seo.title,
      description: seo.description,
      path: seo.path,
      jsonLd: buildStructuredData(seo),
    });
  }, []);

  return (
    <div className="service-page software-page heytrama-visual-scope">
      <Nav
        variant="home"
        tone="ink"
        open={menuOpen}
        onOpenChange={setMenuOpen}
      />

      <main>
        <section className="software-hero">
          <h1 className="font-heading">Que el sistema hable como tu equipo</h1>
          <div>
            <p>
              Desarrollamos software a medida, sistemas internos y aplicaciones
              web en Argentina, con las palabras y los pasos que ya usan todos
              los días.
            </p>
            <Link to="/#contacto" className="home-button">
              Contar mi proyecto
            </Link>
          </div>
        </section>

        <section aria-label="Ejemplo por rubro" className="software-words">
          <div className="software-trades">
            <p id="rubro">Un ejemplo. Elegí el rubro y cambian las palabras.</p>
            <div role="group" aria-labelledby="rubro">
              {TRADES.map(({ name, short }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={index === trade}
                  onClick={() => setTrade(index)}
                >
                  <span className="min-[700px]:hidden">{short}</span>
                  <span className="max-[699px]:hidden">{name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="software-heads">
            <p>Un programa cualquiera</p>
            <p>Uno hecho para ellos</p>
          </div>
          <dl aria-live="polite">
            {GENERIC_WORDS.map((generic, index) => (
              <div key={generic}>
                <dt>{generic}</dt>
                <dd className="font-heading">{TRADES[trade].words[index]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-label="Cuándo conviene un sistema propio"
          className="software-when home-section"
        >
          <div>
            <h2 className="font-heading">
              Si ya existe un programa que te sirve, usalo.
            </h2>
            <p>Sale menos y lo tenés hoy.</p>
          </div>
          <div>
            <h2 className="font-heading">
              Uno propio conviene cuando terminás anotando aparte.
            </h2>
            <p>
              En un cuaderno, en otra planilla o en un mensaje para acordarte.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="preguntas-software"
          className="software-questions home-section"
        >
          <h2 id="preguntas-software" className="font-heading">
            Preguntas sobre software a medida
          </h2>
          <dl>
            {SOFTWARE_QUESTIONS.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-heading">{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="service-closing">
          <h2 className="font-heading">¿Qué anotás aparte?</h2>
          <Link to="/#contacto" className="home-button">
            Contar mi proyecto
          </Link>
          <p>
            <Link to="/diseno-desarrollo-web">
              ¿Lo que necesitás es un sitio web?
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
