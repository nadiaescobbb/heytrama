import { useEffect, useId, useRef, useState } from 'react'

import { BotEngine, type BotFrame, type Look } from '@/bot/engine'
import { EXPRESSION_BY_ID } from '@/bot/expressions'
import { RAYON } from '@/bot/repere'
import { DEFAULT_SHAPE, SHAPE_BY_ID } from '@/bot/skins'

interface MascotaTramaProps {
  size?: number
  /**
   * `reposo`: solo el idle.
   * `campo`: mira hacia abajo a la izquierda, al campo sobre el que está apoyada.
   */
  mirada?: 'reposo' | 'campo'
}

// Ajustado al círculo: su borde inferior apoya en el borde del SVG.
const VB = RAYON * 1.006

const SHAPE = SHAPE_BY_ID.get(DEFAULT_SHAPE)?.radii ?? null
const NEUTRAL = EXPRESSION_BY_ID.get('neutre') ?? null

/** `wander: 1` conserva el movimiento propio del idle mientras mira algo. */
const FIELD_LOOK: Look = { yaw: -22, pitch: -24, mix: 1, spin: 0, wander: 1 }

/**
 * El idle del motor (respira, mueve apenas la mirada y parpadea) corre siempre,
 * con los mismos ojos. `mirada` solo cambia hacia dónde apunta la cara.
 */
export default function MascotaTrama({
  size = 320,
  mirada = 'reposo'
}: MascotaTramaProps) {
  const maskId = `trama-bot-${useId().replace(/:/g, '')}-mask`

  const svgRef = useRef<SVGSVGElement | null>(null)
  const engineRef = useRef<BotEngine | null>(null)

  if (!engineRef.current) {
    engineRef.current = new BotEngine(RAYON, 'idle', SHAPE, NEUTRAL)
    if (mirada === 'campo') engineRef.current.setLook(FIELD_LOOK, 0, 0.001)
  }

  const engine = engineRef.current
  const [frame, setFrame] = useState<BotFrame>(() => engine.sample(0.01))

  useEffect(() => {
    const svg = svgRef.current
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')

    let raf = 0
    let last = 0
    let clock = 0.01
    let visible = true

    function tick(ms: number) {
      raf = requestAnimationFrame(tick)
      clock += last ? Math.min((ms - last) / 1000, 0.064) : 0
      last = ms
      setFrame(engine.sample(clock))
    }

    // Se detiene fuera de pantalla o si la persona pidió menos movimiento.
    function update() {
      cancelAnimationFrame(raf)
      last = 0
      if (visible && !reducedMotion?.matches) raf = requestAnimationFrame(tick)
    }

    const observer =
      svg && 'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            update()
          })
        : null

    if (svg) observer?.observe(svg)
    reducedMotion?.addEventListener('change', update)
    update()

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
      reducedMotion?.removeEventListener('change', update)
    }
  }, [engine])

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox={`${-VB} ${-VB} ${VB * 2} ${VB * 2}`}
      role="img"
      aria-label="Mascota animada de HeyTrama"
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={-VB}
          y={-VB}
          width={VB * 2}
          height={VB * 2}
        >
          <path d={frame.bodyPath} fill="#fff" />

          {frame.eyes.map((eye, i) => (
            <path
              key={i}
              d={eye.d}
              transform={eye.matrix}
              opacity={eye.alpha}
              fill="#000"
            />
          ))}
        </mask>
      </defs>

      {/* Los ojos son huecos del cuerpo: dejan ver el fondo de la página. */}
      <rect
        x={-VB}
        y={-VB}
        width={VB * 2}
        height={VB * 2}
        className="fill-foreground"
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
