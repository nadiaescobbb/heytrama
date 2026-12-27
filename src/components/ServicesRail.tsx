import { useEffect, useRef, useState } from "react";
import { Socket, Tongue } from "@/components/PuzzlePiece";
import { ServiceCase } from "@/components/ServiceCase";
import { SERVICE_AREAS } from "@/data/services";

/** Celular: las necesidades pasan de costado y la pieza queda quieta abajo. */
export function ServicesRail() {
  const [activeArea, setActiveArea] = useState(0);
  const [active, setActive] = useState(0);
  const [loose, setLoose] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const pauseRef = useRef(0);

  const { services } = SERVICE_AREAS[activeArea];
  const service = services[active];

  useEffect(() => () => window.clearTimeout(pauseRef.current), []);

  const centerOf = (card: HTMLElement) =>
    card.offsetLeft + card.offsetWidth / 2;

  // Mientras se desliza la pieza se suelta; al frenar encaja en la más cercana.
  const handleScroll = () => {
    setLoose(true);
    window.clearTimeout(pauseRef.current);
    pauseRef.current = window.setTimeout(() => {
      const rail = railRef.current;
      if (!rail) return;

      const middle = rail.scrollLeft + rail.clientWidth / 2;
      const distances = Array.from(rail.children, (card) =>
        Math.abs(centerOf(card as HTMLElement) - middle),
      );
      setActive(distances.indexOf(Math.min(...distances)));
      setLoose(false);
    }, 130);
  };

  const goTo = (i: number) => {
    const rail = railRef.current;
    const card = rail?.children[i] as HTMLElement | undefined;
    if (!rail || !card) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({
      left: centerOf(card) - rail.clientWidth / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const changeArea = (i: number) => {
    if (railRef.current) railRef.current.scrollLeft = 0;
    setActiveArea(i);
    setActive(0);
  };

  const total = services.length;

  return (
    <div className="services-rail">
      <div className="flex flex-wrap gap-x-7">
        {SERVICE_AREAS.map((area, i) => (
          <button
            key={area.id}
            type="button"
            aria-pressed={i === activeArea}
            onClick={() => changeArea(i)}
            className="services-area"
          >
            {area.shortName}
          </button>
        ))}
      </div>

      <div className="relative mt-3">
        <div ref={railRef} onScroll={handleScroll} className="rail">
          {services.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => goTo(i)}
              className="rail-card font-heading"
            >
              {item.need}
              <svg
                aria-hidden="true"
                width="62"
                height="44"
                viewBox="-31 -41 62 44"
                className="absolute -bottom-[3px] left-1/2 -ml-[31px] overflow-visible"
              >
                <g transform="rotate(90)">
                  <Socket />
                </g>
              </svg>
            </button>
          ))}
        </div>
        <div className="rail-steps">
          <button type="button" onClick={() => goTo((active + total - 1) % total)}>
            Anterior
          </button>
          <button type="button" onClick={() => goTo((active + 1) % total)}>
            Siguiente
          </button>
        </div>
      </div>

      <div className="rail-piece">
        <svg
          aria-hidden="true"
          width="62"
          height="44"
          viewBox="-31 -40 62 44"
          className={`rail-tongue ${loose ? "is-loose" : ""}`}
        >
          <g transform="rotate(90)">
            <Tongue />
          </g>
        </svg>
        <div aria-live="polite" className="rail-content">
          <div className="service-intro">
            <h3 className="font-heading">{service.name}</h3>
            <p>{service.description}</p>
          </div>
          <ServiceCase service={service} short />
        </div>
      </div>
    </div>
  );
}
