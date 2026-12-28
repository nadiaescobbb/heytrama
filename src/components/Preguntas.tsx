import { useEffect, useRef, useState } from "react";
import { MascotaPreguntas, type Gesto } from "@/components/MascotaPreguntas";

interface Pregunta {
  question: string;
  answer: string;
  detail: string;
  /** Gesto con el que la cara acompaña la respuesta. */
  gesto: Gesto;
  /** La cara piensa antes de responder. */
  thinks?: boolean;
}

const PREGUNTAS: readonly Pregunta[] = [
  {
    question: "No sé bien qué necesito. ¿Escribo igual?",
    answer: "Sí.",
    detail:
      "Contanos qué te está pasando y lo ordenamos juntos. En el formulario podés elegir “No estoy seguro todavía”.",
    gesto: "asiente",
  },
  {
    question: "¿Cuánto sale?",
    answer: "Depende del alcance.",
    detail:
      "Un sitio lo presupuestamos después de una charla. Un sistema a medida empieza con una etapa paga para definirlo, y si seguimos, se descuenta.",
    gesto: "reposo",
    thinks: true,
  },
  {
    question: "¿Y después de publicar?",
    answer: "Seguimos, si querés.",
    detail: "Podemos encargarnos del mantenimiento, mes a mes.",
    gesto: "guina",
  },
];

const LISTEN_MS = 500;
const THINK_MS = 1500;

export function Preguntas() {
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(true);
  const [gesto, setGesto] = useState<Gesto>("reposo");
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  function handleNext() {
    clearTimers();
    const next = (current + 1) % PREGUNTAS.length;
    const { gesto: reply, thinks } = PREGUNTAS[next];
    setCurrent(next);

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setAnswered(true);
      setGesto("reposo");
      return;
    }

    setAnswered(false);
    setGesto("escucha");

    if (thinks) {
      timers.current.push(
        window.setTimeout(() => setGesto("piensa"), LISTEN_MS),
      );
    }

    timers.current.push(
      window.setTimeout(
        () => {
          setAnswered(true);
          setGesto(reply);
        },
        LISTEN_MS + (thinks ? THINK_MS : 0),
      ),
    );
  }

  return (
    <section
      id="preguntas"
      aria-labelledby="questions-heading"
      className="questions home-section home-section-joined heytrama-visual-scope"
    >
      <h2 id="questions-heading" className="sr-only">
        Preguntas
      </h2>

      <div className="questions-grid">
        <MascotaPreguntas gesto={gesto} />

        <div className="questions-text">
          {/* Las tres ocupan el mismo lugar: el botón no se mueve al cambiar. */}
          <div className="questions-stack" aria-live="polite">
            {PREGUNTAS.map((item, i) => {
              const isCurrent = i === current;
              const showAnswer = isCurrent && answered;

              return (
                <div
                  key={item.question}
                  className={`questions-item${isCurrent ? " is-current" : ""}${
                    showAnswer ? " is-answered" : ""
                  }`}
                >
                  <h3 className="font-heading" aria-hidden={!isCurrent}>
                    {item.question}
                  </h3>
                  <div className="questions-answer" aria-hidden={!showAnswer}>
                    <p className="questions-reply font-heading">{item.answer}</p>
                    <p className="questions-detail">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button type="button" className="home-button" onClick={handleNext}>
            Otra pregunta
          </button>
        </div>
      </div>
    </section>
  );
}
