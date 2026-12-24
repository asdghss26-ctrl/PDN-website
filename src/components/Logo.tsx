import { COMPANY } from "../content";

/** Official PDN Elevators three-diamond mark (P green, D crimson, N navy) with gold-coral border. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pdn-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5c518" />
          <stop offset="55%" stopColor="#e58d26" />
          <stop offset="100%" stopColor="#d94e34" />
        </linearGradient>
      </defs>

      {/* Left diamond: P (green) */}
      <g>
        <polygon
          points="32,33 58,59 32,85 6,59"
          fill="#156b3a"
          stroke="url(#pdn-rim)"
          strokeWidth="2.8"
          strokeLinejoin="miter"
        />
        <text
          x="32"
          y="69"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="30"
          fontWeight="700"
        >
          P
        </text>
      </g>

      {/* Right diamond: N (navy) */}
      <g>
        <polygon
          points="88,33 114,59 88,85 62,59"
          fill="#0d1b44"
          stroke="url(#pdn-rim)"
          strokeWidth="2.8"
          strokeLinejoin="miter"
        />
        <text
          x="88"
          y="69"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="30"
          fontWeight="700"
        >
          N
        </text>
      </g>

      {/* Top diamond: D (crimson) — overlaps slightly in front */}
      <g>
        <polygon
          points="60,6 91,37 60,68 29,37"
          fill="#8c1818"
          stroke="url(#pdn-rim)"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        <text
          x="60"
          y="48"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="34"
          fontWeight="700"
        >
          D
        </text>
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="h-9 w-auto shrink-0" />
      <span className="flex flex-col">
        <span className="font-display text-[1.1rem] leading-none tracking-[-0.02em]">
          {COMPANY.name}
        </span>
        <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.14em] uppercase opacity-70">
          Elevators &amp; Engineering
        </span>
      </span>
    </span>
  );
}
