import { COMPANY } from "../content";

/** PDN Elevators logo badge with lift track bars */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" fill="currentColor">
      <rect x="2" y="2" width="32" height="32" rx="4" fill="#10231e" />
      {/* Lift guide rail track */}
      <rect x="5.5" y="6" width="2" height="24" fill="#f5b417" />
      <rect x="28.5" y="6" width="2" height="24" fill="#f5b417" />
      {/* Stylized PDN monogram */}
      <path
        d="M10 11h4.8c2.1 0 3.4 1.1 3.4 2.8s-1.3 2.8-3.4 2.8h-2.2V25H10V11zm2.6 1.9v2h2c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1h-2z"
        fill="#ffffff"
      />
      <path
        d="M19.5 11h2.2l3.8 8.4V11H28v14h-2.1L22.1 16.6V25h-2.6V11z"
        fill="#f5b417"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Mark className="h-9 w-9 shrink-0 shadow-sm" />
      <span className="flex flex-col">
        <span className="font-display text-xl leading-none tracking-tight">{COMPANY.name}</span>
        <span className="text-[0.68rem] font-semibold tracking-wider text-current/70 uppercase">
          Engineering Services
        </span>
      </span>
    </span>
  );
}
