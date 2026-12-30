/** Lengua: la parte que sale. Hueco: la parte que la recibe. */
type Side = "tongue" | "socket" | "flat";

interface PuzzlePieceProps {
  width: number;
  left?: Side;
  right?: Side;
  className: string;
}

const HEIGHT = 52;

function rightEdge(x: number, side: Side) {
  if (side === "tongue") {
    return `L${x} 12.92A5 5 0 0 0 ${x + 6.79} 17.59A9 9 0 1 1 ${x + 6.79} 34.41A5 5 0 0 0 ${x} 39.08`;
  }
  if (side === "socket") {
    return `L${x} 12.92A2 2 0 0 1 ${x - 2.71} 14.79A12 12 0 1 0 ${x - 2.71} 37.21A2 2 0 0 1 ${x} 39.08`;
  }
  return "";
}

function leftEdge(side: Side) {
  if (side === "tongue") {
    return "L0 39.08A5 5 0 0 0 -6.79 34.41A9 9 0 1 1 -6.79 17.59A5 5 0 0 0 0 12.92";
  }
  if (side === "socket") {
    return "L0 39.08A2 2 0 0 1 2.71 37.21A12 12 0 1 0 2.71 14.79A2 2 0 0 1 0 12.92";
  }
  return "";
}

/** Fondo de una pieza de la navegación. */
export function PuzzlePiece({
  width,
  left = "flat",
  right = "flat",
  className,
}: PuzzlePieceProps) {
  const d = [
    `M16 0L${width - 16} 0A16 16 0 0 1 ${width} 16`,
    rightEdge(width, right),
    `L${width} 36A16 16 0 0 1 ${width - 16} ${HEIGHT}L16 ${HEIGHT}A16 16 0 0 1 0 36`,
    leftEdge(left),
    "L0 16A16 16 0 0 1 16 0Z",
  ].join("");

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={HEIGHT}
      viewBox={`0 0 ${width} ${HEIGHT}`}
      className={`absolute left-0 top-0 max-w-none overflow-visible ${className}`}
    >
      <path d={d} />
    </svg>
  );
}

/** Pieza con hueco en los dos lados que se estira al ancho disponible. */
export function FlexiblePuzzlePiece({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`absolute inset-0 ${className}`}>
      <svg width="60" height={HEIGHT} className="absolute left-0 top-0">
        <path
          d={`M60 0V${HEIGHT}H16A16 16 0 0 1 0 36${leftEdge("socket")}L0 16A16 16 0 0 1 16 0Z`}
        />
      </svg>
      <span className="absolute inset-y-0 left-[59px] right-[59px] bg-[var(--heytrama-piece)]" />
      <svg width="60" height={HEIGHT} className="absolute right-0 top-0">
        <path
          d={`M0 0H44A16 16 0 0 1 60 16${rightEdge(60, "socket")}L60 36A16 16 0 0 1 44 ${HEIGHT}H0Z`}
        />
      </svg>
    </span>
  );
}

const TONGUE =
  "M0 -20.68A8 8 0 0 1 -10.73 -13.16A14 14 0 1 0 -10.73 13.16A8 8 0 0 1 0 20.68Z";
const TONGUE_BASE = "M-0.8 -19H4V19H-0.8Z";
const SOCKET =
  "M-3 -20.68A5 5 0 0 1 -9.7 -15.98A17 17 0 1 0 -9.7 15.98A5 5 0 0 1 -3 20.68Z";

export function Tongue() {
  return (
    <g className="fill-[var(--heytrama-bone)]">
      <path d={TONGUE} />
      <path d={TONGUE_BASE} />
    </g>
  );
}

/**
 * Lengua grande, para unir dos bloques. El tamaño se define en CSS con `scale`:
 * el trazo no escala, así la separación es siempre de 3px.
 */
export function LargeTongue({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" width="1" height="1" className={className}>
      <g>
        <path
          d={TONGUE}
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
          className="fill-[var(--heytrama-bone)] stroke-[var(--heytrama-bone)]"
        />
        <path
          d={`${TONGUE}M-0.4 -12V12H0V24H8V-24H0V-12Z`}
          className="fill-[var(--heytrama-charcoal)]"
        />
      </g>
    </svg>
  );
}

export function Socket() {
  return <path d={SOCKET} className="fill-[var(--heytrama-charcoal)]" />;
}
