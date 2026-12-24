import type { CSSProperties } from "react";
import type { RideStatus } from "../three/ride";
import { DotMatrix } from "./DotMatrix";

const FLOORS = [
  { index: 2, label: "2", name: "floor 2" },
  { index: 1, label: "1", name: "floor 1" },
  { index: 0, label: "G", name: "the ground floor" },
];
const nameOf = (i: number) => FLOORS.find((f) => f.index === i)?.name ?? "";
const labelOf = (i: number) => FLOORS.find((f) => f.index === i)?.label ?? " ";

function describe({ phase, floor, target, arrow, drop }: RideStatus) {
  switch (phase) {
    case "moving":
      return `Going ${arrow === "down" ? "down" : "up"} to ${nameOf(target)}.`;
    case "closing":
      return "Doors closing.";
    case "opening":
      return `Doors opening at ${nameOf(floor)}.`;
    case "snapping":
    case "falling":
      return "Ropes cut.";
    case "held":
      return `Held. The car dropped ${Math.round(drop * 100)} cm, then the safety gear gripped the rails.`;
    case "recovering":
      return "Fitting new ropes.";
    default:
      return `Doors open at ${nameOf(floor)}.`;
  }
}

interface Props {
  status: RideStatus;
  onCall: (floor: number) => void;
  onCut: () => void;
  onReset: () => void;
}

export function RidePanel({ status, onCall, onCut, onReset }: Props) {
  const { phase, floor, target, arrow } = status;
  const broken = phase === "snapping" || phase === "falling" || phase === "held" || phase === "recovering";
  const heading = phase === "moving" || phase === "closing" ? target : -1;
  return (
    <div className="mt-5 wide:mt-8 short:mt-3">
      <div className="flex items-center gap-3 wide:gap-4">
        <DotMatrix glyphs={[arrow, labelOf(floor)]} className="h-14 rounded-[3px] short:h-11" />
        {FLOORS.map((f) => (
          <button
            key={f.index}
            type="button"
            className="call size-14 text-xl disabled:opacity-40 short:size-11 short:text-base"
            data-lit={heading === f.index}
            disabled={broken}
            aria-label={`Go to ${f.name}`}
            onClick={() => onCall(f.index)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex wide:mt-6 short:mt-3">
        {phase === "held" ? (
          <button
            type="button"
            className="doors"
            style={{ "--panel": "var(--color-pale)", "--label": "var(--color-ink)" } as CSSProperties}
            onClick={onReset}
          >
            Fit new ropes
          </button>
        ) : (
          <button
            type="button"
            className="doors disabled:pointer-events-none disabled:opacity-60"
            style={{ "--panel": "var(--color-stop)", "--label": "#fff" } as CSSProperties}
            disabled={broken}
            onClick={onCut}
          >
            Cut the ropes
          </button>
        )}
      </div>
      <p
        role="status"
        className="mt-4 min-h-[3em] max-w-[34ch] text-base opacity-85 short:mt-2 short:leading-snug"
      >
        {describe(status)}
      </p>
    </div>
  );
}
