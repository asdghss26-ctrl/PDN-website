import type { ReactNode } from "react";

/* Small drawings that stand on the cabin floor in "How we work". Same paint as the 3D model. */

const INK = "var(--color-ink)";
const TURN = "var(--color-turn)";
const DRIVE = "var(--color-drive)";
const STOP = "var(--color-stop)";
const STEEL = "#b9c3be";

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 132"
      className="mt-auto h-auto w-full max-w-[11rem] self-center"
      fill="none"
      stroke={INK}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
      <path d="M6 130.5H154" />
    </svg>
  );
}

/** A plumb line between two shaft walls. */
const Survey = () => (
  <Scene>
    <path d="M28 8V130M132 8V130" strokeWidth="7" strokeLinecap="butt" stroke={STEEL} />
    <path d="M31.5 8V130M128.5 8V130" />
    <path d="M62 8H98M80 8V82" />
    <path d="M71 82H89V88H71Z" fill={INK} />
    <path d="M68 91H92L89 104 80 122 71 104Z" fill={TURN} />
    <path d="M36 46H124M36 46l7-5M36 46l7 5M124 46l-7-5M124 46l-7 5" strokeWidth="2" />
  </Scene>
);

/** A sheet with the shaft plan on it. */
const Drawings = () => (
  <Scene>
    <path d="M24 26H136V122H24Z" fill="#fff" />
    <path d="M44 42H96V104H78M62 104H44V42" strokeWidth="5" />
    <path d="M54 56H86V92H54Z" fill={STEEL} />
    <path d="M58 49H82" strokeWidth="4" stroke={DRIVE} />
    <path d="M108 42V104M104 46l8-8M104 108l8-8" strokeWidth="2" />
    <path d="M118 112H130" strokeWidth="2" />
    <path d="M100 26 116 6 124 12 108 32 98 34Z" fill={TURN} />
  </Scene>
);

/** The machine on its test bench. */
const Workshop = () => (
  <Scene>
    <path d="M14 96H146V104H14Z" fill={STEEL} />
    <path d="M28 104V130M132 104V130" strokeWidth="4" />
    <path d="M66 46H118V88H66Z" fill={DRIVE} />
    <path d="M75 46V88M84 46V88M93 46V88M102 46V88M111 46V88" strokeWidth="2" />
    <path d="M118 52H127V82H118Z" fill={DRIVE} />
    <path d="M72 88H112V96H72Z" fill={INK} />
    <path d="M82 34H104V46H82Z" fill="#fff" />
    <path d="M48 32H64V102H48Z" fill={TURN} transform="translate(0 -2)" />
    <path d="M53 34V96M59 34V96" strokeWidth="1.8" />
    <path d="M38 67H48" strokeWidth="6" />
  </Scene>
);

/** Two rails, the car between them, the counterweight behind. */
const Installation = () => (
  <Scene>
    <path d="M40 34V130M120 34V130" strokeWidth="6" stroke={STEEL} strokeLinecap="butt" />
    <path d="M37 34V130M43 34V130M117 34V130M123 34V130" strokeWidth="1.8" />
    <path d="M22 34H138" strokeWidth="6" />
    <path d="M68 18V62M92 18V50" strokeWidth="2" />
    <circle cx="80" cy="18" r="12" fill={TURN} />
    <circle cx="80" cy="18" r="2.5" fill={INK} />
    <path d="M86 50H108V84H86Z" fill={INK} />
    <path d="M50 62H98V116H50Z" fill="#fff" />
    <path d="M74 62V116" />
    <path d="M50 62H98" strokeWidth="6" />
  </Scene>
);

/** Test weights in the car, and the red wedges on the rails. */
const Testing = () => (
  <Scene>
    <path d="M26 6V130M134 6V130" strokeWidth="6" stroke={STEEL} strokeLinecap="butt" />
    <path d="M23 6V130M29 6V130M131 6V130M137 6V130" strokeWidth="1.8" />
    <path d="M42 14H118V108H42Z" fill="#fff" />
    <path d="M42 108H118" strokeWidth="7" />
    <path
      d="M52 86H78V104H52ZM82 86H108V104H82ZM52 66H78V84H52ZM82 66H108V84H82ZM67 46H93V64H67Z"
      fill={STEEL}
    />
    <path d="M60 90H70M90 90H100M60 70H70M90 70H100M75 50H85" strokeWidth="2" />
    <path d="M18 102H42V122H18ZM118 102H142V122H118Z" fill={STOP} />
  </Scene>
);

/** Oil can and the traction wheel. */
const Aftercare = () => (
  <Scene>
    <circle cx="104" cy="84" r="44" fill={TURN} />
    <circle cx="104" cy="84" r="36" strokeWidth="2" />
    <circle cx="104" cy="84" r="9" fill={INK} />
    <circle cx="104" cy="62" r="7" fill="var(--color-lamp)" />
    <circle cx="104" cy="106" r="7" fill="var(--color-lamp)" />
    <circle cx="82" cy="84" r="7" fill="var(--color-lamp)" />
    <circle cx="126" cy="84" r="7" fill="var(--color-lamp)" />
    <path d="M14 94H46V130H14Z" fill={DRIVE} />
    <path d="M14 94 24 80H36L46 94Z" fill={DRIVE} />
    <path d="M32 80 58 40" strokeWidth="4" />
    <path d="M14 100H6V120H14" strokeWidth="3.4" />
    <path d="M62 34v5" strokeWidth="3.4" stroke={INK} />
  </Scene>
);

export const SCENES = [Survey, Drawings, Workshop, Installation, Testing, Aftercare];
