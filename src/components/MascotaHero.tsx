import { useEffect, useRef } from "react";
import { BotEngine, type Look } from "@/bot/engine";
import { EXPRESSION_BY_ID } from "@/bot/expressions";
import { RAYON } from "@/bot/repere";
import { DEFAULT_SHAPE, SHAPE_BY_ID } from "@/bot/skins";

const SHAPE = SHAPE_BY_ID.get(DEFAULT_SHAPE)?.radii ?? null;
const NEUTRAL = EXPRESSION_BY_ID.get("neutre") ?? null;

const YAW_MAX = 28;
const PITCH_MAX = 26;

const lookToward = (yaw: number, pitch: number): Look => ({
  yaw,
  pitch,
  mix: 1,
  spin: 0,
  wander: 1,
});

const limit = (n: number, max: number) => Math.max(-max, Math.min(max, n));

/** El reposo del motor mira arriba a la derecha; espejado, mira al título. */
const createEngine = () => new BotEngine(RAYON, "idle", SHAPE, NEUTRAL);
const INITIAL = createEngine().sample(0.01);

interface MascotaHeroProps {
  menuOpen: boolean;
}

/**
 * Asoma desde la sección de servicios. Llega mirando al frente, gira hacia el
 * título y acompaña el cursor mientras está dentro del hero.
 */
export function MascotaHero({ menuOpen }: MascotaHeroProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const bodyRef = useRef<SVGPathElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const menuRef = useRef(menuOpen);
  const lookAtMenuRef = useRef<((open: boolean) => void) | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const section = svg?.closest("section");
    if (!svg || !section) return;

    const engine = createEngine();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    let raf = 0;
    let last = 0;
    let clock = 0.01;
    let visible = true;
    let looking = true;
    let turnAt = clock + 0.7;

    engine.setLook(lookToward(0, 0), 0, 0.001);

    function rest() {
      if (!looking) return;
      looking = false;
      turnAt = 0;
      engine.setLook(null, clock, 1.1);
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || menuRef.current) return;

      if (!section!.contains(event.target as Node)) {
        if (!turnAt) rest();
        return;
      }

      const face = svg!.getBoundingClientRect();
      const hero = section!.getBoundingClientRect();
      const x = (event.clientX - face.left - face.width / 2) / (hero.width / 2);
      const y = (event.clientY - face.top - face.height / 2) / (hero.height / 2);

      looking = true;
      turnAt = 0;
      engine.setLook(
        lookToward(limit(-x * YAW_MAX, YAW_MAX), limit(-y * PITCH_MAX, PITCH_MAX)),
        clock,
        0.5,
      );
    }

    lookAtMenuRef.current = (open) => {
      if (!open) {
        rest();
        return;
      }
      looking = true;
      turnAt = 0;
      engine.setLook(lookToward(8, 28), clock, 0.7);
    };

    function tick(ms: number) {
      raf = requestAnimationFrame(tick);
      clock += last ? Math.min((ms - last) / 1000, 0.064) : 0;
      last = ms;
      if (turnAt && clock >= turnAt) rest();

      const frame = engine.sample(clock);
      bodyRef.current?.setAttribute("d", frame.bodyPath);
      Array.from(eyesRef.current?.children ?? []).forEach((eye, i) => {
        const pose = frame.eyes[i];
        eye.setAttribute("opacity", String(pose?.alpha ?? 0));
        if (!pose) return;
        eye.setAttribute("d", pose.d);
        eye.setAttribute("transform", pose.matrix);
      });
    }

    // Se detiene fuera de pantalla o si la persona pidió menos movimiento.
    function update() {
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && !reducedMotion?.matches) raf = requestAnimationFrame(tick);
    }

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
          })
        : null;

    observer?.observe(svg);
    reducedMotion?.addEventListener("change", update);
    window.addEventListener("pointermove", handlePointerMove);
    update();

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      reducedMotion?.removeEventListener("change", update);
      window.removeEventListener("pointermove", handlePointerMove);
      lookAtMenuRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (menuRef.current === menuOpen) return;
    menuRef.current = menuOpen;
    lookAtMenuRef.current?.(menuOpen);
  }, [menuOpen]);

  return (
    <div className="hero-face" aria-hidden="true">
      <svg ref={svgRef} viewBox="-107 -101 214 206" className="block h-auto w-full">
        <g className="fill-[var(--heytrama-charcoal)]">
          <path d="M-106.2 106A30 30 0 0 0 -81.7 57.7L81.7 57.7A30 30 0 0 0 106.2 106Z" />
          <path ref={bodyRef} d={INITIAL.bodyPath} />
        </g>
        <g
          ref={eyesRef}
          transform="scale(-1 1)"
          className="fill-[var(--heytrama-bone)]"
        >
          {INITIAL.eyes.map((eye, i) => (
            <path key={i} d={eye.d} transform={eye.matrix} opacity={eye.alpha} />
          ))}
        </g>
      </svg>
    </div>
  );
}
