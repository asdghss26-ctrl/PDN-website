import type { ReactNode } from "react";
import type { LiftSize, LiftType } from "../content";
import { useTween } from "../lib/useTween";

/* All shapes are drawn in millimetres and scaled, so proportions are true. */

function Dim({
  a,
  b,
  at,
  label,
  axis,
  gap = 9,
}: {
  a: number;
  b: number;
  at: number;
  label: string;
  axis: "x" | "y";
  gap?: number;
}) {
  const mid = (a + b) / 2;
  const across = axis === "x";
  const tick = (p: number) =>
    across ? (
      <path d={`M${p - 4} ${at + 4}l8-8`} strokeWidth="1.6" />
    ) : (
      <path d={`M${at - 4} ${p + 4}l8-8`} strokeWidth="1.6" />
    );
  return (
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {across ? <path d={`M${a - 7} ${at}H${b + 7}`} /> : <path d={`M${at} ${a - 7}V${b + 7}`} />}
      {tick(a)}
      {tick(b)}
      <text
        x={across ? mid : at}
        y={across ? at - gap : mid}
        transform={across ? undefined : `rotate(-90 ${at} ${mid}) translate(0 ${-gap})`}
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        className="text-[23px] font-semibold sm:text-[17px]"
      >
        {label}
      </text>
    </g>
  );
}

function Person({ x, y, turn = 0, size = 1 }: { x: number; y: number; turn?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path
        d="M-226 -14C-226 -96 -120 -118 0 -118S226 -96 226 -14V84a38 38 0 0 1-76 0V34H-150V84a38 38 0 0 1-76 0Z"
        fill="var(--color-drive)"
      />
      <circle r="98" cy="-26" fill="var(--color-ink)" />
    </g>
  );
}

/** Place n people in the car: pick the grid that leaves everyone the most room. */
function crowd(n: number, w: number, d: number) {
  let best = { cols: 1, fit: 0 };
  for (let cols = 1; cols <= 6; cols++) {
    const fit = Math.min(w / cols / 500, d / Math.ceil(n / cols) / 270);
    if (fit > best.fit) best = { cols, fit };
  }
  const { cols, fit } = best;
  const rows = Math.ceil(n / cols);
  return Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? n - cols * (rows - 1) : cols;
    const col = i % cols;
    return {
      x: (col - (inRow - 1) / 2) * (w / cols),
      y: (row - (rows - 1) / 2) * (d / rows),
      turn: ((i * 37) % 15) - 7,
      size: Math.min(1, fit * 0.98),
    };
  });
}

function Load({ type, size, w, d }: { type: LiftType; size: LiftSize; w: number; d: number }) {
  if (type.id === "beds") {
    const bed = { w: 900, l: 2050 };
    const x = -w / 2 + 70 + bed.w / 2;
    const y = -d / 2 + 70 + bed.l / 2;
    const free = w - 70 - bed.w;
    return (
      <>
        <g transform={`translate(${x} ${y})`} stroke="var(--color-ink)" strokeWidth="26">
          <rect x={-bed.w / 2} y={-bed.l / 2} width={bed.w} height={bed.l} rx="70" fill="#fff" />
          <rect x="-300" y={-bed.l / 2 + 90} width="600" height="330" rx="90" fill="var(--color-paper)" />
          <path d={`M${-bed.w / 2} -330H${bed.w / 2}`} />
          <path d={`M${-bed.w / 2} -210H${bed.w / 2}`} />
          <circle cy={-bed.l / 2 + 250} r="105" fill="var(--color-nil)" />
        </g>
        <Person x={w / 2 - free / 2} y={y - 420} turn={90} size={0.92} />
        {free > 700 && <Person x={w / 2 - free / 2} y={y + 420} turn={90} size={0.92} />}
        {d - bed.l > 500 && <Person x={x} y={d / 2 - 250} size={0.92} />}
      </>
    );
  }
  if (type.id === "goods") {
    const wide = w > 1800;
    const pw = wide ? 980 : 1200;
    const pd = wide ? 1200 : 800;
    const cols = Math.floor(w / pw);
    const rows = Math.floor(d / pd);
    const items: ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * (w / cols);
        const y = (r - (rows - 1) / 2) * (d / rows);
        items.push(
          <g key={`${r}-${c}`} transform={`translate(${x} ${y})`} stroke="var(--color-ink)" strokeWidth="24">
            <rect x={-pw / 2 + 20} y={-pd / 2 + 20} width={pw - 40} height={pd - 40} fill="#cfa06a" />
            {[-0.25, 0, 0.25].map((k) => (
              <path key={k} d={`M${-pw / 2 + 20} ${k * (pd - 40)}H${pw / 2 - 20}`} strokeWidth="14" />
            ))}
            <rect x={-pw * 0.33} y={-pd * 0.33} width={pw * 0.66} height={pd * 0.66} fill="#fff" />
            <path d={`M${-pw * 0.33} 0H${pw * 0.33}`} strokeWidth="16" />
          </g>,
        );
      }
    }
    return <>{items}</>;
  }
  if (type.id === "home" && size.persons === 5) {
    return (
      <>
        <g transform={`translate(0 ${d / 2 - 620})`} stroke="var(--color-ink)" strokeWidth="26">
          <rect x="-215" y="-235" width="430" height="470" rx="60" fill="#fff" />
          <rect x="-150" y="330" width="300" height="130" rx="30" fill="#fff" />
          <rect x="-335" y="-330" width="66" height="620" rx="33" fill="var(--color-turn)" />
          <rect x="269" y="-330" width="66" height="620" rx="33" fill="var(--color-turn)" />
        </g>
        <Person x={0} y={d / 2 - 660} size={0.9} />
        <Person x={0} y={-d / 2 + 190} />
      </>
    );
  }
  return (
    <>
      {crowd(size.persons, w, d).map((p, i) => (
        <Person key={i} {...p} />
      ))}
    </>
  );
}

/** Looking straight down the shaft. */
export function PlanDrawing({ type, size }: { type: LiftType; size: LiftSize }) {
  const widest = Math.max(...type.sizes.map((s) => s.shaft[0]));
  const deepest = Math.max(...type.sizes.map((s) => s.shaft[1]));
  const [W, D, w, d, door, k] = useTween([
    ...size.shaft,
    ...size.car,
    size.door,
    Math.min(380 / (widest + 400), 440 / (deepest + 400)),
  ]);
  const WALL = 200;
  const SKIN = 45;
  const side = type.counterweight === "side";
  const spare = side ? Math.min(220, (W - w) * 0.28) : 0;
  const carX = side ? W / 2 - spare - SKIN - w / 2 : 0;
  const front = D / 2;
  const carFront = front - 175;
  const carMid = carFront - d / 2;
  const cx = 268;
  const cy = 506 - (D / 2 + WALL) * k;
  const px = (mm: number) => cx + mm * k;
  const py = (mm: number) => cy + mm * k;

  const rail = (s: number) => {
    const x = carX + s * (w / 2 + SKIN + 34);
    const wall = (s * W) / 2;
    return (
      <g key={s}>
        {!(side && s < 0) && <path d={`M${x + s * 52} ${carMid}H${wall}`} strokeWidth="18" />}
        <path
          d={`M${x + s * 52} ${carMid - 62}V${carMid + 62}M${x + s * 52} ${carMid}H${x - s * 4}`}
          strokeWidth="26"
        />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 540 566"
      className="h-auto w-full"
      role="img"
      aria-label={`Plan of the shaft, seen from above. Shaft ${size.shaft[0]} by ${size.shaft[1]} millimetres, car ${size.car[0]} by ${size.car[1]} millimetres, clear door opening ${size.door} millimetres.`}
    >
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="var(--color-ink)" strokeWidth="1.6" opacity="0.55" />
        </pattern>
        <pattern id="weights" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M0 0V90" stroke="var(--color-ink)" strokeWidth="22" />
        </pattern>
      </defs>

      {/* shaft walls, with the door opening left out of the front one */}
      <path
        fillRule="evenodd"
        fill="url(#hatch)"
        stroke="currentColor"
        strokeWidth="1.6"
        d={`M${px(-W / 2 - WALL)} ${py(-D / 2 - WALL)}H${px(W / 2 + WALL)}V${py(front + WALL)}H${px(carX + door / 2 + 60)}V${py(front)}H${px(W / 2)}V${py(-D / 2)}H${px(-W / 2)}V${py(front)}H${px(carX - door / 2 - 60)}V${py(front + WALL)}H${px(-W / 2 - WALL)}Z`}
      />

      <g transform={`translate(${cx} ${cy}) scale(${k})`} stroke="var(--color-ink)" fill="none">
        {/* counterweight */}
        {side ? (
          <rect
            x={-W / 2 + 85}
            y={carMid - Math.min(d * 0.3, 620)}
            width="150"
            height={Math.min(d * 0.6, 1240)}
            fill="url(#weights)"
            strokeWidth="22"
          />
        ) : (
          <rect
            x={-Math.min(w * 0.4, 520)}
            y={-D / 2 + 70}
            width={Math.min(w * 0.8, 1040)}
            height="140"
            fill="url(#weights)"
            strokeWidth="22"
          />
        )}
        {[-1, 1].map(rail)}

        {/* car */}
        <rect
          x={carX - w / 2 - SKIN}
          y={carFront - d - SKIN}
          width={w + SKIN * 2}
          height={d + SKIN * 2}
          fill="var(--color-ink)"
          stroke="none"
        />
        <rect x={carX - w / 2} y={carFront - d} width={w} height={d} fill="var(--color-lamp)" stroke="none" />
        <rect
          x={carX - door / 2}
          y={carFront - 2}
          width={door}
          height={SKIN + 8}
          fill="var(--color-lamp)"
          stroke="none"
        />

        {/* car doors and landing doors, a little open */}
        {[-1, 1].map((s) => (
          <g key={s} fill="var(--color-drive)" stroke="none">
            <rect
              x={s > 0 ? carX + 26 : carX - door / 2 - 26}
              y={carFront + SKIN + 12}
              width={door / 2}
              height="38"
            />
            <rect x={s > 0 ? carX + 26 : carX - door / 2 - 26} y={front + 26} width={door / 2} height="38" />
          </g>
        ))}

        <g transform={`translate(${carX} ${carFront - d / 2})`}>
          <Load type={type} size={size} w={w} d={d} />
        </g>
      </g>

      {/* dimensions */}
      <g stroke="currentColor" strokeWidth="0.8" opacity="0.45">
        <path
          d={`M${px(carX - w / 2)} ${py(carFront - d)}V${py(-D / 2 - WALL) - 28}M${px(carX + w / 2)} ${py(carFront - d)}V${py(-D / 2 - WALL) - 28}`}
        />
        <path
          d={`M${px(carX - w / 2)} ${py(carFront - d)}H${px(-W / 2 - WALL) - 30}M${px(carX - w / 2)} ${py(carFront)}H${px(-W / 2 - WALL) - 30}`}
        />
      </g>
      <Dim
        axis="x"
        a={px(carX - w / 2)}
        b={px(carX + w / 2)}
        at={py(-D / 2 - WALL) - 22}
        label={`Car ${size.car[0]}`}
      />
      <Dim
        axis="y"
        a={py(carFront - d)}
        b={py(carFront)}
        at={px(-W / 2 - WALL) - 24}
        label={`Car ${size.car[1]}`}
      />
      <Dim
        axis="x"
        a={px(-W / 2)}
        b={px(W / 2)}
        at={py(front + WALL) + 26}
        gap={-23}
        label={`Shaft ${size.shaft[0]}`}
      />
      <Dim
        axis="y"
        a={py(-D / 2)}
        b={py(front)}
        at={px(W / 2 + WALL) + 24}
        gap={-23}
        label={`Shaft ${size.shaft[1]}`}
      />
    </svg>
  );
}

const metres = (mm: number) => `${(mm / 1000).toFixed(1)} m`;

/** The shaft from the side, with every floor it serves. */
export function SectionDrawing({
  type,
  size,
  floors,
  pit,
  headroom,
}: {
  type: LiftType;
  size: LiftSize;
  floors: number;
  pit: number;
  headroom: number;
}) {
  const travel = (floors - 1) * type.floorHeight;
  const total = pit + travel + headroom;
  const [k, D, d, P, T, H, F] = useTween([
    Math.min(470 / total, 150 / (size.shaft[1] + 400)),
    size.shaft[1],
    size.car[1],
    pit,
    travel,
    headroom,
    type.floorHeight,
  ]);
  const left = 62;
  const ground = 528 - P * k;
  const y = (mm: number) => ground - mm * k;
  const right = left + D * k;
  const wall = Math.max(2.5, 200 * k);
  const top = y(T + H);
  const carH = 2350 * k;
  const every = Math.max(1, Math.ceil(17 / (F * k)));
  const carLeft = left + 175 * k;
  const carRight = carLeft + d * k;
  const wheelY = top + Math.max(5, 420 * k);
  const wheelR = Math.max(3.5, 260 * k);
  const weightX = Math.min(right - 60 * k, carRight + Math.max(6, (right - carRight) * 0.55));
  const ropeX = (carLeft + carRight) / 2;
  const marks = [
    { from: 0, to: -P, name: "Pit", value: metres(pit) },
    { from: 0, to: T, name: "Travel", value: metres(travel) },
    { from: T, to: T + H, name: "Headroom", value: metres(headroom) },
  ];
  const dimX = right + wall + 20;

  return (
    <svg
      viewBox="0 0 330 566"
      className="mx-auto h-auto w-full max-w-[18rem] sm:max-w-none"
      role="img"
      aria-label={`Section through the shaft: ${floors} floors, ${metres(travel)} of travel, ${metres(pit)} pit and ${metres(headroom)} headroom.`}
    >
      <path
        d={`M${left - wall} ${top - wall}H${right + wall}V${y(-P) + wall}H${left - wall}ZM${left} ${top}V${y(-P)}H${right}V${top}Z`}
        fillRule="evenodd"
        fill="url(#hatch)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {Array.from({ length: floors }, (_, i) => {
        const fy = y(i * F);
        const name = i === 0 ? "G" : String(i);
        return (
          <g key={i}>
            <path d={`M${left - wall - 20} ${fy}H${left}`} stroke="currentColor" strokeWidth="2.2" />
            <rect
              x={left - wall - 0.6}
              y={fy - 2100 * k}
              width={wall + 1.2}
              height={2100 * k}
              fill={i === 0 ? "var(--color-lamp)" : "var(--color-drive)"}
              stroke="currentColor"
              strokeWidth="1"
            />
            {(i % every === 0 || i === floors - 1) && (i === floors - 1 || (floors - 1 - i) * F * k > 15) && (
              <text
                x={left - wall - 26}
                y={fy + 5}
                textAnchor="end"
                className="fill-current text-[15px] font-semibold"
              >
                {name}
              </text>
            )}
          </g>
        );
      })}

      {/* ropes, wheel, counterweight, car at the ground floor */}
      <path
        d={`M${ropeX} ${y(0) - carH}V${wheelY}M${weightX} ${wheelY}V${y(T + 600)}`}
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d={`M${ropeX} ${wheelY - wheelR}H${weightX}`} stroke="currentColor" strokeWidth="1.2" />
      <circle
        cx={ropeX}
        cy={wheelY}
        r={wheelR}
        fill="var(--color-turn)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x={weightX - Math.max(2, 85 * k)}
        y={y(T + 600)}
        width={Math.max(4, 170 * k)}
        height={1900 * k}
        fill="currentColor"
      />
      <rect
        x={carLeft}
        y={y(0) - carH}
        width={carRight - carLeft}
        height={carH}
        fill="var(--color-lamp)"
        stroke="currentColor"
        strokeWidth="2"
      />

      {marks.map((m) => {
        const a = y(m.from);
        const b = y(m.to);
        const mid = (a + b) / 2;
        const low = m.name === "Pit" ? Math.max(mid, y(0) + 12) : mid;
        return (
          <g key={m.name} stroke="currentColor" strokeWidth="1">
            <path d={`M${dimX} ${a}V${b}`} />
            <path d={`M${dimX - 4} ${a + 4}l8-8M${dimX - 4} ${b + 4}l8-8`} strokeWidth="1.6" />
            <text x={dimX + 13} y={low - 2} className="fill-current text-[15px] font-semibold" stroke="none">
              {m.name}
            </text>
            <text x={dimX + 13} y={low + 15} className="fill-current text-[15px]" stroke="none">
              {m.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
