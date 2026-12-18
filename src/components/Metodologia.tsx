
import { useEffect, useRef, type CSSProperties } from "react";

const steps = [
  {
    name: "Entender",
    description:
      "Conversamos sobre tu negocio, qué necesitás resolver y a quién querés llegar. Antes de pensar en una solución, entendemos el problema.",
    layout: "methodology-step-01",
  },
  {
    name: "Estructurar",
    description:
      "Definimos qué tiene que incluir el proyecto, cómo se va a organizar y qué funciones necesita. Así sabemos qué vamos a construir antes de empezar.",
    layout: "methodology-step-02",
  },
  {
    name: "Diseñar",
    description:
      "Diseñamos las pantallas, organizamos la información y definimos cómo se va a usar. Cada decisión visual responde a lo que necesita el proyecto.",
    layout: "methodology-step-03",
  },
  {
    name: "Construir",
    description:
      "Programamos el proyecto, conectamos lo que necesita y comprobamos que funcione correctamente. Después lo publicamos para que puedas empezar a usarlo.",
    layout: "methodology-step-04",
  },
] as const;

export default function Metodologia() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    const items = grid.querySelectorAll<HTMLElement>("[data-bento-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    items.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="proceso"
      className="bg-[var(--heytrama-bone)] py-24 heytrama-visual-scope"
      aria-labelledby="process-heading"
    >
      <h2 id="process-heading" className="sr-only">
        Proceso de trabajo
      </h2>

      <div className="container-trama">
        <header className="mb-6 md:mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.01em] text-[#111111]">
            Cómo trabajamos
          </p>
        </header>

        <div
          ref={gridRef}
          className="methodology-bento-grid"
        >
          {steps.map((step, index) => (
            <article
              key={step.name}
              data-bento-reveal
              style={{ "--stagger": `${index * 80}ms` } as CSSProperties}
              className={`methodology-bento-card ${step.layout} flex min-w-0 flex-col bg-[var(--heytrama-neutral-100)]`}
            >
              <div className="methodology-card-inner flex flex-1 flex-col justify-between gap-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-heading text-xl font-medium leading-tight tracking-[-0.015em] text-[#111111] md:text-2xl">
                    {step.name}
                  </h3>
                  <span
                    className="font-mono text-xs tabular-nums tracking-[0.04em] text-[#111111]/40"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="max-w-[42ch] font-sans text-sm leading-relaxed text-[#111111]/75 md:text-base">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .methodology-bento-grid {
          isolation: isolate;
          grid-template-areas:
            "step-01 step-01 step-01 step-01 step-01 step-01 step-01 step-02 step-02 step-02 step-02 step-02"
            "step-03 step-03 step-03 step-03 step-03 step-04 step-04 step-04 step-04 step-04 step-04 step-04";
          display: grid;
          min-height: 516px;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(254px, 1fr));
          gap: 8px;
          --puzzle-tab-size: 36px;
          --puzzle-tab-offset: -26px;
          --puzzle-tab-clip: 9px;
          --puzzle-socket-size: 52px;
          --puzzle-socket-offset: -26px;
          --puzzle-socket-clip: 25px;
        }

        .methodology-step-01 { grid-area: step-01; }
        .methodology-step-02 { grid-area: step-02; }
        .methodology-step-03 { grid-area: step-03; }
        .methodology-step-04 { grid-area: step-04; }

        .methodology-bento-card {
          position: relative;
          min-height: 254px;
          overflow: visible;
          border: 1px solid var(--heytrama-neutral-200);
          border-radius: 20px;
          padding: 40px 44px;
        }

        .methodology-card-inner {
          opacity: 0;
        }

        .methodology-bento-card.is-visible .methodology-card-inner {
          animation: methodology-bento-enter 420ms var(--ease-standard, ease) both;
          animation-delay: var(--stagger, 0ms);
        }

        .methodology-bento-card::before,
        .methodology-bento-card::after {
          position: absolute;
          border-radius: 50%;
          border: 1px solid var(--heytrama-neutral-200);
          box-sizing: border-box;
          content: "";
          pointer-events: none;
        }

        .methodology-bento-card::before {
          z-index: 3;
          width: var(--puzzle-tab-size);
          height: var(--puzzle-tab-size);
          background: var(--heytrama-neutral-100);
        }

        .methodology-bento-card::after {
          z-index: 2;
          width: var(--puzzle-socket-size);
          height: var(--puzzle-socket-size);
          background: var(--heytrama-bone);
        }

        .methodology-step-01 { padding-right: 56px; padding-bottom: 52px; }
        .methodology-step-01::before { top: 50%; right: var(--puzzle-tab-offset); transform: translateY(-50%); clip-path: inset(-2px -2px -2px var(--puzzle-tab-clip)); }
        .methodology-step-01::after { right: 50%; bottom: var(--puzzle-socket-offset); transform: translateX(50%); clip-path: inset(-2px -2px var(--puzzle-socket-clip) -2px); }

        .methodology-step-02 { padding-bottom: 44px; padding-left: 56px; }
        .methodology-step-02::before { bottom: var(--puzzle-tab-offset); left: 50%; transform: translateX(-50%); clip-path: inset(var(--puzzle-tab-clip) -2px -2px -2px); }
        .methodology-step-02::after { top: 50%; left: var(--puzzle-socket-offset); transform: translateY(-50%); clip-path: inset(-2px -2px -2px var(--puzzle-socket-clip)); }

        .methodology-step-03 { padding-top: 44px; padding-right: 56px; }
        .methodology-step-03::before { top: var(--puzzle-tab-offset); left: 70%; transform: translateX(-50%); clip-path: inset(-2px -2px var(--puzzle-tab-clip) -2px); }
        .methodology-step-03::after { top: 50%; right: var(--puzzle-socket-offset); transform: translateY(-50%); clip-path: inset(-2px var(--puzzle-socket-clip) -2px -2px); }

        .methodology-step-04 { padding-top: 52px; padding-left: 48px; }
        .methodology-step-04::before { top: 50%; left: var(--puzzle-tab-offset); transform: translateY(-50%); clip-path: inset(-2px var(--puzzle-tab-clip) -2px -2px); }
        .methodology-step-04::after { top: var(--puzzle-socket-offset); left: 64.2857%; transform: translateX(-50%); clip-path: inset(var(--puzzle-socket-clip) -2px -2px -2px); }

        @keyframes methodology-bento-enter {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @media (max-width: 767px) {
          .methodology-bento-grid {
            min-height: 410px;
            grid-template-rows: repeat(2, minmax(200px, 1fr));
            gap: 6px;
            --puzzle-tab-size: 22px;
            --puzzle-tab-offset: -16px;
            --puzzle-tab-clip: 5px;
            --puzzle-socket-size: 34px;
            --puzzle-socket-offset: -18px;
            --puzzle-socket-clip: 17px;
          }

          .methodology-bento-card {
            min-height: 200px;
            border-radius: 14px;
            padding: 16px 14px;
          }

          .methodology-card-inner {
            gap: 12px;
          }

          .methodology-bento-card h3 {
            font-size: 16px;
          }

          .methodology-bento-card p {
            font-size: 12px;
            line-height: 1.45;
          }

          .methodology-step-01 { padding-right: 18px; padding-bottom: 24px; }
          .methodology-step-02 { padding-bottom: 18px; padding-left: 22px; }
          .methodology-step-03 { padding-top: 18px; padding-right: 22px; }
          .methodology-step-04 { padding-top: 24px; padding-left: 18px; }
        }

        @media (min-width: 375px) and (max-width: 767px) {
          .methodology-bento-card {
            padding: 20px 18px;
          }

          .methodology-bento-card h3 {
            font-size: 18px;
          }

          .methodology-bento-card p {
            font-size: 13px;
            line-height: 1.5;
          }

          .methodology-step-01 { padding-right: 22px; padding-bottom: 26px; }
          .methodology-step-02 { padding-bottom: 20px; padding-left: 24px; }
          .methodology-step-03 { padding-top: 20px; padding-right: 24px; }
          .methodology-step-04 { padding-top: 26px; padding-left: 22px; }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .methodology-bento-grid {
            min-height: 500px;
            grid-template-rows: repeat(2, minmax(246px, 1fr));
          }

          .methodology-bento-card {
            padding: 32px;
          }

          .methodology-step-01 { padding-right: 48px; padding-bottom: 48px; }
          .methodology-step-02 { padding-bottom: 32px; padding-left: 48px; }
          .methodology-step-03 { padding-top: 32px; padding-right: 48px; }
          .methodology-step-04 { padding-top: 48px; padding-left: 32px; }
        }

        @media (min-width: 1024px) {
          .methodology-bento-grid {
            min-height: 516px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .methodology-bento-card,
          .methodology-card-inner {
            opacity: 1 !important;
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
