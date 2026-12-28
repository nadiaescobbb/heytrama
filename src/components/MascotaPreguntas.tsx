import { useEffect, useRef } from "react";
import { BotEngine, type Look } from "@/bot/engine";
import { EXPRESSION_BY_ID } from "@/bot/expressions";
import { RAYON } from "@/bot/repere";
import { DEFAULT_SHAPE, SHAPE_BY_ID } from "@/bot/skins";

export type Gesto = "reposo" | "escucha" | "piensa" | "asiente" | "guina";

const SHAPE = SHAPE_BY_ID.get(DEFAULT_SHAPE)?.radii ?? null;
const NEUTRAL = EXPRESSION_BY_ID.get("neutre") ?? null;

/** Mira hacia la pregunta, que está a su derecha. */
const lookAtText = (pitch = 2): Look => ({
  yaw: 15,
  pitch,
  mix: 1,
  spin: 0,
  wander: 1,
});

const createEngine = () => {
  const engine = new BotEngine(RAYON, "idle", SHAPE, NEUTRAL);
  engine.setLook(lookAtText(), 0, 0.001);
  return engine;
};
const INITIAL = createEngine().sample(0.01);

const NOD = [-20, 10, -14, 4];
const NOD_STEP = 0.24;
const WINK_TIME = 1.6;

interface MascotaPreguntasProps {
  gesto: Gesto;
}

/** Sale por el borde izquierdo y responde con un gesto a cada pregunta. */
export function MascotaPreguntas({ gesto }: MascotaPreguntasProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const bodyRef = useRef<SVGPathElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const playRef = useRef<((gesto: Gesto) => void) | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const engine = createEngine();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    let raf = 0;
    let last = 0;
    let clock = 0.01;
    let visible = true;
    let queue: { at: number; run: () => void }[] = [];

    function rest() {
      engine.setState("idle", clock);
      engine.setLook(lookAtText(), clock, 0.5);
      svg!.dataset.gesto = "reposo";
    }

    playRef.current = (next) => {
      queue = [];
      rest();
      if (reducedMotion?.matches) return;
      svg.dataset.gesto = next;

      if (next === "escucha") engine.setState("wide", clock);
      if (next === "piensa") engine.setState("thinking", clock);
      if (next === "guina") {
        engine.setState("wink", clock);
        queue = [{ at: clock + WINK_TIME, run: rest }];
      }
      if (next === "asiente") {
        queue = NOD.map((pitch, i) => ({
          at: clock + 0.2 + i * NOD_STEP,
          run: () => engine.setLook(lookAtText(pitch), clock, NOD_STEP * 1.6),
        }));
      }
    };

    function draw() {
      const frame = engine.sample(clock);
      bodyRef.current?.setAttribute("d", frame.bodyPath);
      Array.from(eyesRef.current?.children ?? []).forEach((eye, i) => {
        const pose = frame.eyes[i];
        eye.setAttribute("opacity", String(pose?.alpha ?? 0));
        if (!pose) return;
        eye.setAttribute("d", pose.d);
        eye.setAttribute("transform", pose.matrix);
      });
      Array.from(dotsRef.current?.children ?? []).forEach((dot, i) => {
        const pose = frame.dots[i];
        dot.setAttribute("opacity", String(pose?.opacity ?? 0));
        if (!pose) return;
        dot.setAttribute("cx", String(pose.x));
        dot.setAttribute("cy", String(pose.y));
        dot.setAttribute("r", String(pose.r));
      });
    }

    function tick(ms: number) {
      raf = requestAnimationFrame(tick);
      clock += last ? Math.min((ms - last) / 1000, 0.064) : 0;
      last = ms;
      while (queue.length && clock >= queue[0].at) queue.shift()!.run();
      draw();
    }

    // Se detiene fuera de pantalla o si la persona pidió menos movimiento.
    function update() {
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && !reducedMotion?.matches) raf = requestAnimationFrame(tick);
    }

    // Si se pide menos movimiento a mitad de un gesto, queda en reposo.
    function handleMotionChange() {
      if (reducedMotion?.matches) {
        queue = [];
        rest();
        clock += 1;
        draw();
      }
      update();
    }

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
          })
        : null;

    observer?.observe(svg);
    reducedMotion?.addEventListener("change", handleMotionChange);
    update();

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      reducedMotion?.removeEventListener("change", handleMotionChange);
      playRef.current = null;
    };
  }, []);

  useEffect(() => {
    playRef.current?.(gesto);
  }, [gesto]);

  return (
    <div className="questions-face" aria-hidden="true">
      <svg ref={svgRef} viewBox="-100 -100 200 200" data-gesto="reposo">
        <g>
          <g className="fill-[var(--heytrama-charcoal)]">
            <path ref={bodyRef} d={INITIAL.bodyPath} />
            <g ref={dotsRef}>
              <circle r="0" opacity="0" />
              <circle r="0" opacity="0" />
            </g>
          </g>
          <g ref={eyesRef} className="fill-[var(--heytrama-bone)]">
            {INITIAL.eyes.map((eye, i) => (
              <path key={i} d={eye.d} transform={eye.matrix} opacity={eye.alpha} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
