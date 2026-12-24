import { GLYPHS } from "../lib/matrix";

/** Dot-matrix display, like the one above the lift doors. */
export function DotMatrix({ glyphs, className }: { glyphs: string[]; className?: string }) {
  const cols = glyphs.length * 6 + 1;
  return (
    <svg viewBox={`0 0 ${cols} 9`} className={className} aria-hidden="true">
      <rect width={cols} height="9" rx="0.5" fill="#0a1210" />
      {glyphs.map((name, g) =>
        (GLYPHS[name] ?? GLYPHS[" "]).map((row, y) =>
          [...row].map((on, x) => (
            <circle
              key={`${g}-${y}-${x}`}
              cx={g * 6 + x + 1.5}
              cy={y + 1.5}
              r="0.39"
              fill={on === "1" ? "var(--color-turn)" : "#1e2b27"}
            />
          )),
        ),
      )}
    </svg>
  );
}
