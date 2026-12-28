import { useState } from "react";
import { Socket, Tongue } from "@/components/PuzzlePiece";

const STEPS = [
  {
    name: "Entender",
    description:
      "Conocemos tu negocio, qué te está frenando y qué necesitás conseguir.",
    // Espacios duros: el corte de línea cae antes de cada frase.
    outcome: "Queda claro qué hace\u00a0falta. Y\u00a0qué\u00a0no.",
  },
  {
    name: "Estructurar",
    description: "Ordenamos lo que hay que hacer y lo que puede esperar.",
    outcome: "Queda el alcance por escrito.",
  },
  {
    name: "Diseñar",
    description: "Armamos las pantallas y cómo se usa cada una.",
    outcome: "Lo ves antes de que se programe.",
  },
  {
    name: "Desarrollar",
    description: "Programamos, integramos y probamos.",
    outcome: "Queda funcionando.",
  },
];

const LAST = STEPS.length - 1;

/** Une la etapa con la que sigue. */
function StepTongue() {
  return (
    <svg aria-hidden="true" width="1" height="1" className="process-tongue">
      <g>
        <Socket />
        <Tongue />
      </g>
    </svg>
  );
}

/** Escritorio: las cuatro etapas a la vista, en una tira. */
function StepsStrip() {
  return (
    <ol className="process-strip hidden nav-wide:grid">
      {STEPS.map((step, i) => (
        <li key={step.name} className="process-piece">
          <h3 className="font-heading">{step.name}</h3>
          <p className="process-description">{step.description}</p>
          <p className="process-outcome font-heading">
            <span>{step.outcome}</span>
          </p>
          {i < LAST && <StepTongue />}
        </li>
      ))}
    </ol>
  );
}

/** Celular y tablet vertical: siempre hay una etapa abierta. */
function StepsAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <ol className="process-steps nav-wide:hidden">
      {STEPS.map((step, i) => {
        const isOpen = i === open;
        const contentId = `process-step-${i}`;

        return (
          <li
            key={step.name}
            className={`process-piece ${isOpen ? "is-open" : ""}`}
          >
            <h3 className="font-heading">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setOpen(i)}
              >
                {step.name}
              </button>
            </h3>
            <div
              id={contentId}
              aria-hidden={!isOpen}
              className="process-content"
            >
              <div>
                <div className="process-body">
                  <p>{step.description}</p>
                  <p className="process-outcome font-heading">
                    {step.outcome}
                  </p>
                </div>
              </div>
            </div>
            {i < LAST && <StepTongue />}
          </li>
        );
      })}
    </ol>
  );
}

export default function Metodologia() {
  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="process home-section home-section-joined heytrama-visual-scope"
    >
      <div className="process-header">
        <h2 id="process-heading" className="font-heading">
          Cómo trabajamos
        </h2>
        <p className="nav-wide:hidden">
          No empezamos por el código. Tocá cada etapa y mirá qué queda resuelto.
        </p>
        <p className="hidden nav-wide:block">
          No empezamos por el código. Antes de programar, los dos sabemos qué
          vamos a hacer y por qué.
        </p>
      </div>

      <StepsStrip />
      <StepsAccordion />
    </section>
  );
}
