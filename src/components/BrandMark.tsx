import { PuzzlePiece } from "@/components/PuzzlePiece";

const INK = "fill-[var(--heytrama-charcoal)]";
const BONE = "fill-[var(--heytrama-bone)]";

/** Isotipo en su pieza, con la lengua que encastra en el nombre. */
export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="relative grid h-[52px] w-[52px] flex-none place-items-center">
      <PuzzlePiece width={52} right="tongue" className={inverted ? BONE : INK} />
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className={`relative h-11 w-11 ${inverted ? INK : BONE}`}
      >
        <g transform="rotate(28 16 16)">
          <rect x="8.6" y="9.5" width="6.4" height="13.5" rx="3.2" />
          <rect x="17" y="7" width="6.4" height="13.5" rx="3.2" />
        </g>
      </svg>
    </span>
  );
}
