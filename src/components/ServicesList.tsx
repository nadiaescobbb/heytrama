import { useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Socket, Tongue } from "@/components/PuzzlePiece";
import { ServiceCase } from "@/components/ServiceCase";
import { SERVICE_AREAS } from "@/data/services";

const ALL_SERVICES = SERVICE_AREAS.flatMap((area) => area.services);
const INITIAL = 1;

/** Escritorio: las nueve necesidades a la vista y una sola pieza que responde. */
export function ServicesList() {
  const [active, setActive] = useState(INITIAL);
  const tongueRef = useRef<SVGSVGElement>(null);
  const service = ALL_SERVICES[active];

  // La posición sale del alto de fila definido en CSS (--row-height).
  const position = (i: number) => {
    const group = i < SERVICE_AREAS[0].services.length ? 0 : 1;
    return `translateY(calc(${i + 0.5} * var(--row-height) + ${group + 1} * var(--label-height) + ${group} * var(--group-gap) - 31px))`;
  };

  const select = (i: number) => {
    if (i === active) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      tongueRef.current?.animate?.(
        [
          { transform: `${position(active)} scale(1)` },
          { transform: `${position(active)} scale(0)`, offset: 0.28 },
          { transform: `${position(i)} scale(0)`, offset: 0.3 },
          { transform: `${position(i)} scale(1.08)`, offset: 0.8 },
          { transform: `${position(i)} scale(1)` },
        ],
        { duration: 460, easing: "ease-out" },
      );
    }
    setActive(i);
  };

  let index = -1;

  return (
    <div className="services-list">
      <div>
        {SERVICE_AREAS.map((area) => (
          <div key={area.id} className="services-group">
            <h3>
              <Link to={area.to}>{area.name}</Link>
            </h3>
            {area.services.map((item) => {
              index += 1;
              const i = index;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => select(i)}
                  className="services-row font-heading"
                >
                  {item.need}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="services-piece">
        <svg
          ref={tongueRef}
          aria-hidden="true"
          width="50"
          height="62"
          viewBox="-44 -31 50 62"
          className="services-tongue"
          style={{ transform: position(active) } as CSSProperties}
        >
          <Socket />
          <Tongue />
        </svg>
        <div aria-live="polite" className="flex h-full flex-col">
          <div className="service-intro">
            <h3 className="font-heading">{service.name}</h3>
            <p>{service.description}</p>
          </div>
          <ServiceCase service={service} />
        </div>
      </div>
    </div>
  );
}
