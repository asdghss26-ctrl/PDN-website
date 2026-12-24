import type { RideStatus } from "../three/ride";
import { DotMatrix } from "./DotMatrix";

const FLOORS = [
  { index: 2, label: "2", name: "floor 2" },
  { index: 1, label: "1", name: "floor 1" },
  { index: 0, label: "G", name: "the ground floor" },
];
const nameOf = (i: number) => FLOORS.find((f) => f.index === i)?.name ?? "";
const labelOf = (i: number) => FLOORS.find((f) => f.index === i)?.label ?? " ";

function describe({ phase, floor, target, arrow }: RideStatus) {
  switch (phase) {
    case "moving":
      return `Going ${arrow === "down" ? "down" : "up"} to ${nameOf(target)}.`;
    case "closing":
      return "Doors closing.";
    case "opening":
      return `Doors opening at ${nameOf(floor)}.`;
    default:
      return `Doors open at ${nameOf(floor)}.`;
  }
}

interface Props {
  status: RideStatus;
  onCall: (floor: number) => void;
}

export function RidePanel({ status, onCall }: Props) {
  const { phase, floor, target, arrow } = status;
  const heading = phase === "moving" || phase === "closing" ? target : -1;
  return (
    <div className="mt-5 wide:mt-8 short:mt-3">
      <div className="flex items-center gap-3 wide:gap-4">
        <DotMatrix glyphs={[arrow, labelOf(floor)]} className="h-14 rounded-[3px] short:h-11" />
        {FLOORS.map((f) => (
          <button
            key={f.index}
            type="button"
            className="call size-14 text-xl short:size-11 short:text-base"
            data-lit={heading === f.index}
            aria-label={`Go to ${f.name}`}
            onClick={() => onCall(f.index)}
          >
            {f.label}
          </button>
        ))}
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
