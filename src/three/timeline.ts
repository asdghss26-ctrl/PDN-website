import * as THREE from "three";
import type { V3 } from "./kit";
import type { Lift } from "./model";
import type { Materials } from "./materials";
import { createBolts, type Bolt } from "./bolts";
import { createHoist, type Hoist } from "./rigging";
import * as D from "./dims";

/**
 * Scroll time runs from 0 (opening view) to LAST. One unit is one step of the build,
 * and the text for step n is on screen around time n.
 */
export const LAST = 8.45;

/** Scroll time to screens of scrolling: the building steps get more room than the rest. */
const PACE: [number, number][] = [
  [0, 0],
  [0.5, 0.6],
  [6.45, 9.2],
  [LAST, 11.4],
];
export const SCREENS = PACE[PACE.length - 1][1];

function through(table: [number, number][], from: 0 | 1, v: number) {
  const to = from ? 0 : 1;
  let i = 0;
  while (i < table.length - 2 && v > table[i + 1][from]) i++;
  const [a, b] = [table[i], table[i + 1]];
  const k = Math.min(1, Math.max(0, (v - a[from]) / (b[from] - a[from])));
  return a[to] + (b[to] - a[to]) * k;
}
/** Where in the build a scroll position is, and back. Both take and give fractions of the whole track. */
export const timeAt = (track: number) => through(PACE, 1, track * SCREENS);
export const trackAt = (s: number) => through(PACE, 0, s) / SCREENS;

type Range = [number, number];
type HoistName = "chainA" | "chainB" | "lineA" | "lineB" | "lineC" | "lineD";

interface Lifted {
  by: HoistName;
  /** Where the slings meet, and where they are attached, with the part in its finished place. */
  hook: V3;
  ends?: V3[];
  /** A fixed point overhead. Without it the hoist follows the load. */
  anchor?: V3;
  /** Point on the path (0 to 1) at which the slings come off. 1 = once it has landed. */
  letGo?: number;
}

/** Things that travel together, and how they get to their place. */
interface Unit {
  /** Part names, each with its place in the opening view as an offset from its finished place. */
  parts: [string, V3?][];
  /** Offsets from the finished place: [time 0 to 1, x, y, z]. The last leg sets how it lands. */
  path: [number, number, number, number][];
  fit: Range;
  lifted?: Lifted;
  /** Turned this far (radians) when it sets off. */
  turn?: V3;
  /** How hard it lands: 1 is a motor on steel beams. */
  weight?: number;
  /** Long pieces swing less. 1 = swings freely. */
  loose?: number;
  /** Hung here first, then pushed home. */
  rest?: V3;
  push?: Range;
}

/** The opening view floats above the building. The first scroll takes the camera down into the shaft. */
export const HERO_Y = 11;
const HERO_GONE = 0.6;

const S = D.SHEAVE;
const at = (x: number, y: number, z: number): V3 => [x, S.y + y, S.z + z];

/** Down on the hoist, stop just above, then slowly onto the seat. */
const lower = (x: number, y: number, z: number): Unit["path"] => [
  [0, x, y, z],
  [0.3, x * 0.8, y * 0.62, z * 0.8],
  [0.7, 0, 0.14, 0],
  [0.8, 0, 0.115, 0],
  [1, 0, 0, 0],
];
/** Down in front of the building, set on the landing, then walked in through the opening. */
const deliver = (y: number, z: number, inside: V3 = [0, 0.045, 0]): Unit["path"] => [
  [0, inside[0], y, z],
  [0.36, inside[0], 0.16, z],
  [0.45, inside[0], inside[1] + 0.02, z],
  [0.52, inside[0], inside[1], z - 0.05],
  [0.86, inside[0], inside[1], 0.02],
  [0.92, 0, inside[1], 0],
  [1, 0, 0, 0],
];
const LANDED = 0.47;

const RAIL_FIT: Record<string, Range[]> = {
  L: [
    [0.64, 0.9],
    [0.99, 1.15],
    [1.23, 1.37],
  ],
  R: [
    [0.68, 0.94],
    [1.02, 1.18],
    [1.25, 1.39],
  ],
};
const CWT_RAIL_FIT: Record<string, Range[]> = {
  L: [
    [0.78, 0.99],
    [1.07, 1.23],
    [1.29, 1.41],
  ],
  R: [
    [0.81, 1.02],
    [1.09, 1.25],
    [1.31, 1.43],
  ],
};
const SIDES = ["L", "R"] as const;
const railTop = (i: number) => D.RAIL_FROM + (i + 1) * D.RAIL_PIECE;

const UNITS: Unit[] = [
  /* already in the pit when we arrive */
  {
    parts: [["bufferCar", [0, 0.02, 0]]],
    path: [
      [0, 0, 0, 0],
      [1, 0, 0, 0],
    ],
    fit: [0.3, 0.31],
  },
  {
    parts: [["bufferCwt", [1.75, 0.15, -0.55]]],
    path: [
      [0, 0, 0, 0],
      [1, 0, 0, 0],
    ],
    fit: [0.3, 0.31],
  },
  {
    parts: [["tension", [1, 0.25, 0.25]]],
    path: [
      [0, 0, 0, 0],
      [1, 0, 0, 0],
    ],
    fit: [0.3, 0.31],
  },

  /* rails, one length on top of the other */
  ...SIDES.flatMap((side, n): Unit[] => {
    const s = n ? 1 : -1;
    return [0, 1, 2].flatMap((i): Unit[] => [
      {
        parts: [[`rail${side}${i}`, [s * 1.12, 0, 0]]],
        path: lower(-s * 0.13, 5.6, 0.12),
        fit: RAIL_FIT[side][i],
        lifted: { by: n ? "lineB" : "lineA", hook: [s * 0.83, railTop(i) + 0.03, 0] },
        weight: 0.35,
        loose: 0.3,
      },
      {
        parts: [[`cwtRail${side}${i}`]],
        path: lower(-s * 0.1, 5.4, 0.14),
        fit: CWT_RAIL_FIT[side][i],
        lifted: { by: n ? "lineD" : "lineC", hook: [s * 0.57, railTop(i) + 0.03, D.CWT_Z] },
        weight: 0.2,
        loose: 0.3,
      },
    ]);
  }),

  /* machine */
  {
    parts: [["bed", [0, -5.42, 0]]],
    path: lower(0.2, 3, 0.1),
    fit: [1.5, 1.74],
    lifted: {
      by: "chainA",
      hook: [0, 10.02, S.z],
      ends: [
        [-0.62, 9.22, S.z + 0.16],
        [0.62, 9.22, S.z + 0.16],
        [-0.62, 9.22, S.z - 0.16],
        [0.62, 9.22, S.z - 0.16],
      ],
    },
    turn: [0, 0.24, 0],
    weight: 1,
  },
  {
    parts: [
      ["motor", [0.52, -5.2, 0]],
      ["brake", [0.24, -5.1, 0]],
    ],
    path: lower(0.45, 2.7, 0.15),
    fit: [1.76, 2.02],
    lifted: { by: "chainB", hook: at(0.327, 0.84, 0), ends: [at(0.187, 0.37, 0), at(0.467, 0.37, 0)] },
    turn: [0, -0.35, 0],
    weight: 1,
  },
  {
    parts: [
      ["sheave", [0.02, -5.2, 0]],
      ["bearing", [-0.26, -5.2, 0]],
    ],
    path: [
      [0, -0.75, 2.6, 0.05],
      [0.3, -0.6, 1.5, 0.03],
      [0.6, -0.36, 0.03, 0],
      [0.7, -0.33, 0.012, 0],
      [0.94, -0.02, 0.012, 0],
      [1, 0, 0, 0],
    ],
    fit: [1.98, 2.22],
    lifted: { by: "chainA", hook: at(0, 0.7, 0), ends: [at(0, 0.17, 0.205), at(0, 0.17, -0.205)] },
    turn: [0, 0.4, 0],
    weight: 0.5,
  },
  {
    parts: [["controller", [-0.92, -5.52, 0]]],
    path: lower(-0.4, 2.7, 0.1),
    fit: [2.12, 2.36],
    lifted: {
      by: "chainB",
      hook: [-0.62, 10.66, S.z],
      ends: [
        [-0.79, 10.21, S.z],
        [-0.45, 10.21, S.z],
      ],
    },
    turn: [0, 0.5, 0],
    weight: 0.6,
  },
  {
    parts: [["governor", [0.98, -5.55, 0.1]]],
    path: lower(0.1, 2.4, 0.1),
    fit: [2.24, 2.4],
    lifted: { by: "lineA", hook: [D.GOVERNOR.x, D.GOVERNOR.y + 0.15, D.GOVERNOR.z] },
    weight: 0.15,
  },

  /* counterweight: the frame comes up its own rails, the weights go in from the landing */
  {
    parts: [["cwtFrame", [1.75, -4.95, -0.55]]],
    path: [
      [0, 0, -4.7, 0],
      [0.75, 0, -0.16, 0],
      [0.84, 0, -0.1, 0],
      [1, 0, 0, 0],
    ],
    fit: [2.45, 2.7],
    lifted: {
      by: "chainA",
      hook: [0, 2.6, 0],
      ends: [
        [-0.34, 2.1, 0],
        [0.34, 2.1, 0],
      ],
      anchor: [0, 8.98, D.CWT_Z],
    },
    loose: 0.15,
  },
  ...Array.from({ length: D.CWT_BLOCKS }, (_, i): Unit => {
    const seat = D.CWT_BASE + D.TRAVEL + 0.197 + i * 0.151;
    const over = Math.max(0.05, D.FLOORS[2] + 0.2 - seat);
    const gap = i < 6 ? 0 : 0.42 + (i - 6) * 0.17;
    return {
      parts: [[`block${i}`, [1.75, -4.95 + gap, -0.55]]],
      path: [
        [0, 0, over, 3.6],
        [0.3, 0, over, 2.1],
        [0.72, 0, 0.055 + (over - 0.05) * 0.3, 0.42],
        [0.88, 0, 0.055, 0],
        [1, 0, 0, 0],
      ],
      fit: [2.63 + i * 0.027, 2.725 + i * 0.027],
      weight: 0.4,
    };
  }),
  {
    parts: [["diverter", [0, -5.46, -0.5]]],
    path: [
      [0, 0, 2.6, -0.16],
      [0.55, 0, -0.16, -0.16],
      [0.66, 0, -0.2, -0.13],
      [0.84, 0, -0.17, 0],
      [1, 0, 0, 0],
    ],
    fit: [2.93, 3.09],
    lifted: { by: "lineB", hook: [0, D.DIVERTER.y + 0.26, D.DIVERTER.z] },
    weight: 0.2,
    loose: 0.4,
  },

  /* car frame, from the bottom up */
  {
    parts: [
      ["plank", [0, -0.4, 0]],
      ["safetyL", [-0.62, -0.3, 0]],
      ["safetyR", [0.62, -0.3, 0]],
    ],
    path: lower(0, 5.2, 0),
    fit: [3.54, 3.78],
    lifted: {
      by: "chainB",
      hook: [0, 0.72, 0],
      ends: [
        [-0.52, -0.19, 0],
        [0.52, -0.19, 0],
      ],
    },
    weight: 0.8,
    loose: 0.35,
  },
  ...SIDES.map((side, n): Unit => {
    const s = n ? 1 : -1;
    return {
      parts: [[`upright${side}`, [s * 0.62, 0, 0]]],
      path: lower(-s * 0.1, 4.6, 0.12),
      fit: n ? [3.8, 3.99] : [3.76, 3.95],
      lifted: { by: n ? "lineB" : "lineA", hook: [s * 0.685, 2.75, 0] },
      weight: 0.4,
      loose: 0.35,
    };
  }),
  {
    parts: [["crosshead", [0, 0.62, 0]]],
    path: lower(0, 3.2, 0),
    fit: [3.96, 4.18],
    lifted: {
      by: "chainB",
      hook: [0, 3.5, 0],
      ends: [
        [-0.48, 2.7, 0],
        [0.48, 2.7, 0],
      ],
    },
    weight: 0.7,
    loose: 0.5,
  },

  /* cabin, in through the ground floor opening */
  {
    parts: [["platform", [0, -0.1, 0]]],
    path: deliver(4.4, 2.5, [0, 0.13, 0]),
    fit: [4.46, 4.76],
    lifted: {
      by: "chainA",
      hook: [0, 0.95, 0],
      ends: [
        [-0.55, 0, 0.6],
        [0.55, 0, 0.6],
        [-0.55, 0, -0.6],
        [0.55, 0, -0.6],
      ],
      letGo: LANDED,
    },
    turn: [0, -0.3, 0],
    weight: 0.7,
  },
  {
    parts: [["wallBack", [0, 0, -0.95]]],
    path: deliver(4.6, 3.1),
    fit: [4.64, 4.94],
    lifted: {
      by: "chainB",
      hook: [0, 2.78, -0.685],
      ends: [
        [-0.52, 2.24, -0.685],
        [0.52, 2.24, -0.685],
      ],
      letGo: LANDED,
    },
    turn: [0, 0.35, 0],
    weight: 0.45,
  },
  ...SIDES.map((side, n): Unit => {
    const s = n ? 1 : -1;
    return {
      parts: [[`wall${side}`, [s * 0.36, 0, 0]]],
      path: deliver(4.6, 2.5, [-s * 0.14, 0.04, 0]),
      fit: n ? [4.86, 5.14] : [4.8, 5.08],
      lifted: {
        by: n ? "chainB" : "chainA",
        hook: [s * 0.605, 2.78, 0],
        ends: [
          [s * 0.605, 2.24, 0.52],
          [s * 0.605, 2.24, -0.52],
        ],
        letGo: LANDED,
      },
      turn: [0, -s * 0.4, 0],
      weight: 0.4,
    };
  }),
  {
    parts: [["ceiling", [0, 0.38, 0]]],
    path: deliver(3.4, 2.6, [0, 0.12, 0]),
    fit: [5.04, 5.3],
    lifted: {
      by: "chainA",
      hook: [0, 3.15, 0],
      ends: [
        [-0.52, 2.33, 0.58],
        [0.52, 2.33, 0.58],
        [-0.52, 2.33, -0.58],
        [0.52, 2.33, -0.58],
      ],
      letGo: LANDED,
    },
    turn: [0, 0.3, 0],
    weight: 0.4,
  },
  {
    parts: [["front", [0, 0, 0.55]]],
    path: deliver(4.6, 2.1),
    fit: [5.2, 5.4],
    lifted: {
      by: "chainB",
      hook: [0, 2.75, 0.678],
      ends: [
        [-0.5, 2.24, 0.678],
        [0.5, 2.24, 0.678],
      ],
      letGo: LANDED,
    },
    weight: 0.3,
  },

  /* doors */
  {
    parts: [["operator", [0, 0.42, 0.95]]],
    path: deliver(3.2, 2.1, [0, 0.06, 0]),
    fit: [5.46, 5.68],
    lifted: {
      by: "chainA",
      hook: [0, 2.95, 0.712],
      ends: [
        [-0.62, 2.46, 0.712],
        [0.62, 2.46, 0.712],
      ],
      letGo: LANDED,
    },
    weight: 0.35,
  },
  ...SIDES.map((side, n): Unit => {
    const s = n ? 1 : -1;
    return {
      parts: [[`carDoor${side}`, [s * 0.1, 0, 1.05]]],
      path: deliver(4.4, 2.1),
      fit: n ? [5.65, 5.86] : [5.6, 5.81],
      lifted: {
        by: n ? "chainA" : "chainB",
        hook: [s * 0.2285, 2.72, 0.742],
        ends: [
          [s * 0.2285 - 0.13, 2.24, 0.742],
          [s * 0.2285 + 0.13, 2.24, 0.742],
        ],
        letGo: LANDED,
      },
      turn: [0, -s * 0.3, 0],
      weight: 0.25,
      rest: [s * 0.46, 0, 0],
      push: [5.87, 5.99],
    };
  }),
  ...[0, 1, 2].flatMap((f): Unit[] => {
    const y = D.FLOORS[f];
    const late = f * 0.03;
    const near = f === 0;
    return [
      {
        parts: [[`entrance${f}`, near ? [-0.55, 0, 1.7] : undefined]],
        path: near
          ? deliver(4.4, 1.9)
          : [
              [0, 0, 0.04, 2.6],
              [0.9, 0, 0.04, 0],
              [1, 0, 0, 0],
            ],
        fit: [5.79 + late, 6.0 + late],
        lifted: near
          ? {
              by: "chainB",
              hook: [0, 2.8, 0.9],
              ends: [
                [-0.45, 2.3, 0.9],
                [0.45, 2.3, 0.9],
              ],
              letGo: LANDED,
            }
          : undefined,
        weight: near ? 0.35 : 0,
      },
      ...SIDES.map((side, n): Unit => {
        const s = n ? 1 : -1;
        return {
          parts: [[`landingDoor${f}${side}`, near ? [n ? -0.52 : -0.72, 0, 2.2] : undefined]],
          path: near
            ? deliver(4.4, 1.9)
            : [
                [0, 0, 0.04, 2.6],
                [0.9, 0, 0.04, 0],
                [1, 0, 0, 0],
              ],
          fit: [(n ? 6.0 : 5.95) + late, (n ? 6.2 : 6.15) + late],
          lifted: near
            ? {
                by: n ? "chainB" : "chainA",
                hook: [s * 0.2285, y + 2.68, 0.826],
                ends: [
                  [s * 0.2285 - 0.13, y + 2.18, 0.826],
                  [s * 0.2285 + 0.13, y + 2.18, 0.826],
                ],
                letGo: LANDED,
              }
            : undefined,
          turn: [0, -s * 0.3, 0],
          weight: near ? 0.2 : 0,
          rest: [s * 0.46, 0, 0],
          push: [6.21 + late, 6.33 + late],
        };
      }),
    ];
  }),
];

/* ---------- bolts ---------- */

/** A run of bolts going in one after the other. */
function run(from: number, step: number, points: { p: V3; n: V3 }[], size: number, takes = 0.05): Bolt[] {
  return points.map((b, i) => ({ ...b, size, at: [from + i * step, from + i * step + takes] }));
}

function fixings() {
  const root: Bolt[] = [];
  const car: Bolt[] = [];
  const both = [-1, 1];

  /* rail clips at every bracket, and the plates that join two lengths of rail */
  SIDES.forEach((side, n) => {
    const s = n ? 1 : -1;
    RAIL_FIT[side].forEach(([, done], i) => {
      const from = D.RAIL_FROM + i * D.RAIL_PIECE;
      const levels = D.RING_BEAMS.filter((y) => y >= from && y < from + D.RAIL_PIECE);
      root.push(
        ...run(
          done + 0.004,
          0.009,
          levels.flatMap((y) =>
            both.map((z) => ({ p: [s * 0.842, y, z * 0.057] as V3, n: [-s, 0, 0] as V3 })),
          ),
          0.0115,
        ),
      );
      if (i > 0) {
        root.push(
          ...run(
            done - 0.004,
            0.006,
            [-0.11, -0.05, 0.05, 0.11].flatMap((dy) =>
              both.map((z) => ({ p: [s * 0.85, from + dy, z * 0.044] as V3, n: [-s, 0, 0] as V3 })),
            ),
            0.009,
          ),
        );
      }
    });
  });

  /* machine */
  const up: V3 = [0, 1, 0];
  root.push(
    ...run(
      1.745,
      0.008,
      both.flatMap((x) =>
        [0.2, 0.12, -0.12, -0.2].map((z) => ({ p: [x * 0.945, 9.037, S.z + z] as V3, n: up })),
      ),
      0.0125,
    ),
    ...run(
      2.025,
      0.012,
      [0.262, 0.395].flatMap((x) => both.map((z) => ({ p: at(x, -0.26, z * 0.235), n: up }))),
      0.017,
      0.06,
    ),
    ...run(
      2.222,
      0.01,
      [-0.255, -0.165].flatMap((x) => both.map((z) => ({ p: at(x, -0.3, z * 0.2), n: up }))),
      0.012,
    ),
    ...run(
      2.362,
      0.01,
      both.flatMap((x) => both.map((z) => ({ p: [-0.62 + x * 0.245, 9.251, S.z + z * 0.1] as V3, n: up }))),
      0.0095,
    ),
    ...run(
      2.402,
      0.01,
      both.flatMap((x) =>
        both.map((z) => ({
          p: [D.GOVERNOR.x + 0.03 + x * 0.075, D.GOVERNOR.y - 0.154, D.GOVERNOR.z + z * 0.082] as V3,
          n: up,
        })),
      ),
      0.0085,
    ),
    ...run(
      3.09,
      0.01,
      both.flatMap((x) =>
        both.map((dy) => ({
          p: [x * 0.15, D.DIVERTER.y + 0.04 + dy * 0.045, -0.4] as V3,
          n: [x, 0, 0] as V3,
        })),
      ),
      0.0115,
    ),
  );

  /* car frame corners: three to a face */
  const corner = (y: number) =>
    both.flatMap((x) =>
      both.flatMap((z) =>
        [
          [-0.022, 0.034],
          [0.022, 0],
          [-0.022, -0.034],
        ].map(([dx, dy]) => ({
          p: [x * 0.687 + dx, y + dy, z * 0.082] as V3,
          n: [0, 0, z] as V3,
        })),
      ),
    );
  car.push(...run(3.985, 0.006, corner(-0.27), 0.012), ...run(4.185, 0.006, corner(2.62), 0.012));

  /* cabin panels, door gear, door frame */
  car.push(
    ...both.flatMap((x, i) =>
      run(
        5.09 + i * 0.05,
        0.008,
        [-0.52, -0.18, 0.18, 0.52].map((z) => ({ p: [x * 0.62, 0.08, z] as V3, n: [x, 0, 0] as V3 })),
        0.0085,
      ),
    ),
    ...run(
      5.302,
      0.01,
      both.flatMap((x) => both.map((z) => ({ p: [x * 0.56, 2.326, z * 0.63] as V3, n: up }))),
      0.0085,
    ),
    ...run(
      5.685,
      0.01,
      [-0.45, -0.15, 0.15, 0.45].map((x) => ({ p: [x, 2.425, 0.718] as V3, n: [0, 0, 1] as V3 })),
      0.0095,
    ),
  );
  root.push(
    ...D.FLOORS.flatMap((y, f) =>
      run(
        6.002 + f * 0.03,
        0.009,
        both.flatMap((x) =>
          [0.3, 1.45, 2.0].map((dy) => ({ p: [x * 0.507, y + dy, 0.935] as V3, n: [0, 0, 1] as V3 })),
        ),
        0.0075,
      ),
    ),
  );
  return { root, car };
}

/* ---------- playing it back ---------- */

/** Scroll time at which a part has settled into place. */
export const settledAt = (part: string) =>
  UNITS.find((u) => u.parts.some(([name]) => name === part))?.fit[1] ?? 0;

const clamp = THREE.MathUtils.clamp;
export const ramp = (s: number, a: number, b: number) => clamp((s - a) / (b - a), 0, 1);
export const smooth = (k: number) => k * k * (3 - 2 * k);
const expoOut = (k: number) => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k));

/** Monotone cubic interpolation: smooth through every key, never overshoots one. */
function curve(xs: number[], ys: number[]) {
  const n = xs.length;
  const d = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i]));
  const m = ys.map((_, i) => {
    if (i === 0) return d[0];
    if (i === n - 1) return d[n - 2];
    if (d[i - 1] * d[i] <= 0) return 0;
    const h0 = xs[i] - xs[i - 1];
    const h1 = xs[i + 1] - xs[i];
    const w0 = 2 * h1 + h0;
    const w1 = h1 + 2 * h0;
    return (w0 + w1) / (w0 / d[i - 1] + w1 / d[i]);
  });
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

/** How a hanging load moves on top of its path: the line swings, and the load rocks under the hook. */
interface Body {
  x: number;
  z: number;
  vx: number;
  vz: number;
  rx: number;
  rz: number;
  wx: number;
  wz: number;
  yaw: number;
  wy: number;
  /** Last path position and speed, to get the pull on the load. */
  px: number;
  py: number;
  pz: number;
  sx: number;
  sz: number;
  pace: number;
  awake: boolean;
}
const still = (): Body => ({
  x: 0,
  z: 0,
  vx: 0,
  vz: 0,
  rx: 0,
  rz: 0,
  wx: 0,
  wz: 0,
  yaw: 0,
  wy: 0,
  px: 0,
  py: 0,
  pz: 0,
  sx: 0,
  sz: 0,
  pace: 0,
  awake: false,
});

const STEP = 1 / 90;
const LINE = (2 * Math.PI) / 2.7; // seconds for one swing of the line
const ROCK = (2 * Math.PI) / 1.35; // and for the load under its hook

function swing(b: Body, o: V3, time: number, dt: number, phase: number) {
  if (!b.awake) {
    Object.assign(b, still(), { px: o[0], py: o[1], pz: o[2], awake: true });
    b.rx = Math.sin(phase * 5) * 0.02;
    b.rz = Math.cos(phase * 3) * 0.02;
    return;
  }
  const sx = (o[0] - b.px) / dt;
  const sy = (o[1] - b.py) / dt;
  const sz = (o[2] - b.pz) / dt;
  const pull = (now: number, before: number) => clamp((now - before) / dt, -7, 7);
  const ax = pull(sx, b.sx);
  const az = pull(sz, b.sz);
  b.pace += (Math.min(1, Math.hypot(sx, sy, sz) / 1.4) - b.pace) * Math.min(1, dt * 7);
  /* Nothing hangs perfectly still: a little air, and more of it while the hoist is running. */
  const air = 0.05 + b.pace * 0.2;
  const gx = Math.sin(time * 1.7 + phase) * air + Math.sin(time * 0.63 + phase * 2.1) * air;
  const gz = Math.cos(time * 1.45 + phase * 1.6) * air;
  for (let left = Math.min(dt, 0.1); left > 1e-5; left -= STEP) {
    const h = Math.min(left, STEP);
    b.vx += (-LINE * LINE * b.x - 0.5 * b.vx - ax * 0.45 + gx) * h;
    b.vz += (-LINE * LINE * b.z - 0.5 * b.vz - az * 0.45 + gz) * h;
    b.x = clamp(b.x + b.vx * h, -0.17, 0.17);
    b.z = clamp(b.z + b.vz * h, -0.17, 0.17);
    b.wx += (-ROCK * ROCK * b.rx - 0.95 * b.wx + az * 0.55 + gz * 1.3) * h;
    b.wz += (-ROCK * ROCK * b.rz - 0.95 * b.wz - ax * 0.55 - gx * 1.3) * h;
    b.rx = clamp(b.rx + b.wx * h, -0.11, 0.11);
    b.rz = clamp(b.rz + b.wz * h, -0.11, 0.11);
    b.wy += (-1.5 * b.yaw - 0.45 * b.wy + gx * 1.7) * h;
    b.yaw = clamp(b.yaw + b.wy * h, -0.2, 0.2);
  }
  b.px = o[0];
  b.py = o[1];
  b.pz = o[2];
  b.sx = sx;
  b.sz = sz;
}

export function createTimeline(
  lift: Lift,
  m: Materials,
  onLand: (weight: number, where: THREE.Box3) => void,
) {
  const hoists: Record<HoistName, Hoist> = {
    chainA: createHoist(m, "chain"),
    chainB: createHoist(m, "chain"),
    lineA: createHoist(m, "line"),
    lineB: createHoist(m, "line"),
    lineC: createHoist(m, "line"),
    lineD: createHoist(m, "line"),
  };
  for (const hoist of Object.values(hoists)) lift.root.add(hoist.group);

  const fix = fixings();
  const bolts = [createBolts(m.steel, fix.root), createBolts(m.steel, fix.car)];
  lift.root.add(bolts[0].mesh);
  lift.car.add(bolts[1].mesh);

  const items = UNITS.map((unit, u) => {
    const parts = unit.parts.map(([name, hero], n) => {
      const object = lift.parts.get(name);
      if (!object) throw new Error(`Unknown part: ${name}`);
      return { object, hero, home: object.position.clone(), phase: u * 1.7 + n * 0.6 };
    });
    const times = unit.path.map((k) => k[0]);
    return {
      unit,
      parts,
      parent: parts[0].object.parent!,
      pivot: unit.lifted ? new THREE.Vector3(...unit.lifted.hook) : parts[0].home.clone(),
      ends: (unit.lifted?.ends ?? []).map((e) => new THREE.Vector3(...e)),
      path: [1, 2, 3].map((c) =>
        curve(
          times,
          unit.path.map((k) => k[c]),
        ),
      ),
      body: still(),
      phase: u * 1.7,
      last: -1,
    };
  });
  const plumbs = SIDES.map((side) => lift.parts.get(`plumb${side}`)!);
  const plumbY = plumbs[0].position.y;
  const shaft = lift.parts.get("shaft")!;
  const brackets = lift.parts.get("brackets")!;

  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const hook = new THREE.Vector3();
  const anchor = new THREE.Vector3();
  const slack = new THREE.Vector3();
  const tips = [0, 1, 2, 3].map(() => new THREE.Vector3());
  const where = new THREE.Box3();
  let before = 0;

  /**
   * @param s     scroll time
   * @param burst 0 = finished lift, 1 = fully exploded; only used for the opening animation
   * @param time  seconds
   * @param dt    seconds since the last frame; 0 places everything without any swing
   * Returns the rope lengths, and whether something is hanging and should keep moving.
   */
  return function apply(s: number, burst: number, time: number, dt: number) {
    const busy = new Set<HoistName>();
    let hanging = false;
    /* Landings are only felt at a normal pace, not when someone jumps down the page. */
    const steady = dt > 0 && Math.abs(s - before) < 0.05;
    before = s;

    for (const item of items) {
      const { unit, parts, parent, pivot, body } = item;
      const t = ramp(s, unit.fit[0], unit.fit[1]);

      if (s < unit.fit[0]) {
        const show = s < HERO_GONE;
        for (const { object, hero, home, phase } of parts) {
          object.visible = show && Boolean(hero);
          if (!object.visible || !hero) continue;
          const own = expoOut(clamp(burst * 1.35 - (phase % 1) * 0.35, 0, 1));
          const bob = own * (dt > 0 ? 0.02 : 0);
          object.quaternion.identity();
          object.position.set(
            home.x + hero[0] * own + Math.cos(time * 0.5 + phase) * bob * 0.5,
            home.y + hero[1] * own + HERO_Y + Math.sin(time * 0.7 + phase * 1.3) * bob,
            home.z + hero[2] * own,
          );
        }
        body.awake = false;
        item.last = -1;
        continue;
      }

      const o = item.path.map((f) => f(t)) as V3;
      if (unit.rest) {
        const home = unit.push ? smooth(ramp(s, unit.push[0], unit.push[1])) : 1;
        for (let c = 0; c < 3; c++) o[c] += unit.rest[c] * (1 - home);
      }

      /* Free on the hoist, held steady for the last bit, solid once it is down. */
      const go = unit.lifted?.letGo ?? 1;
      let free = 0;
      let walk = 0;
      if (t < 1 && dt > 0) {
        swing(body, o, time, dt, item.phase);
        hanging = true;
        if (unit.lifted && t < go) free = 1 - smooth(ramp(t, go * 0.72, go * 0.98));
        else walk = body.pace * (1 - smooth(ramp(t, 0.86, 1)));
      } else body.awake = false;
      const loose = (unit.loose ?? 1) * free;

      const spin = unit.turn && t < 1 ? 1 - smooth(ramp(t, 0.12, Math.min(0.66, go * 0.94))) : 0;
      e.set(
        (unit.turn?.[0] ?? 0) * spin + body.rx * loose + Math.sin(time * 6.1 + item.phase) * 0.007 * walk,
        (unit.turn?.[1] ?? 0) * spin + body.yaw * loose,
        (unit.turn?.[2] ?? 0) * spin + body.rz * loose + Math.sin(time * 3.05 + item.phase) * 0.009 * walk,
      );
      q.setFromEuler(e);
      const dx = o[0] + body.x * free;
      const dy = o[1] + Math.abs(Math.sin(time * 6.1 + item.phase)) * 0.007 * walk;
      const dz = o[2] + body.z * free;
      for (const { object, home } of parts) {
        v.copy(home).sub(pivot).applyQuaternion(q);
        object.visible = true;
        object.quaternion.copy(q);
        object.position.set(pivot.x + v.x + dx, pivot.y + v.y + dy, pivot.z + v.z + dz);
      }

      if (steady && t === 1 && item.last >= 0 && item.last < 1 && unit.weight) {
        where.makeEmpty();
        for (const { object } of parts) where.expandByObject(object);
        onLand(unit.weight, where);
      }
      item.last = t;

      /* The hoist: taut while it carries, then the slings drop off and the hook goes back up. */
      if (unit.lifted) {
        const { by } = unit.lifted;
        const off = unit.fit[0] + (unit.fit[1] - unit.fit[0]) * go;
        const r = ramp(s, off + 0.006, off + 0.07);
        if (r < 1) {
          const c = t > go ? (item.path.map((f) => f(go)) as V3) : [dx, dy, dz];
          if (t > go && unit.rest) c[0] += unit.rest[0];
          hook.set(pivot.x + c[0], pivot.y + c[1], pivot.z + c[2]).add(parent.position);
          const planned = t > go ? 0 : 1;
          if (unit.lifted.anchor) anchor.set(...unit.lifted.anchor);
          else anchor.set(hook.x - body.x * free * planned, 15.5, hook.z - body.z * free * planned);
          /* The legs drop straight as the hook lifts, so their ends never dip below where they were fixed. */
          const loosen = smooth(ramp(r, 0, 0.4));
          let need = 0;
          item.ends.forEach((end, i) => {
            tips[i].copy(end).sub(pivot);
            if (t <= go) tips[i].applyQuaternion(q);
            const length = tips[i].length();
            need = Math.max(need, length + tips[i].y);
            slack.set(tips[i].x * 0.1, -length * 0.99, tips[i].z * 0.1);
            tips[i].lerp(slack, loosen);
          });
          const rise = (need + 0.07) * Math.min(1, loosen * 1.6) + 7 * Math.pow(Math.max(0, r - 0.3), 2);
          hook.y += rise;
          if (hook.y < anchor.y - 0.4) {
            for (let i = 0; i < item.ends.length; i++) tips[i].add(hook);
            hoists[by].hold({ hook, anchor, ends: tips.slice(0, item.ends.length) });
            busy.add(by);
          }
        }
      }
    }
    for (const [name, hoist] of Object.entries(hoists)) if (!busy.has(name as HoistName)) hoist.hide();
    for (const b of bolts) b.apply(s);

    /* The building is below the opening view, so it only matters once the camera is on its way down. */
    shaft.visible = brackets.visible = s > 0.02;

    /* Plumb lines: they swing when we arrive, settle, and are wound up when the rails are done. */
    const wound = smooth(ramp(s, 1.4, 1.54));
    const calmDown = dt > 0 ? 0.004 + 0.02 * (1 - smooth(ramp(s, 0.45, 0.9))) : 0;
    plumbs.forEach((line, i) => {
      line.visible = s > 0.02 && wound < 1;
      line.position.y = plumbY + wound * 11;
      line.rotation.x = Math.sin(time * 1.05 + i * 1.9) * calmDown;
      line.rotation.z = Math.cos(time * 0.97 + i * 2.4) * calmDown * 0.8;
    });
    if (dt > 0 && s > 0.02 && s < 1.54) hanging = true;

    lift.setCableRun(smooth(ramp(s, 2.37, 2.47)));
    lift.setBraces(smooth(ramp(s, 4.76, 4.86)));
    lift.setTravellingCable(smooth(ramp(s, 5.3, 5.46)));
    const governor = smooth(ramp(s, 4.3, 4.44));
    lift.govRope.visible = governor > 0.001;
    lift.govRope.scale.y = Math.max(0.001, governor);

    return {
      hanging,
      cwtRope: smooth(ramp(s, 3.08, 3.17)),
      topRope: smooth(ramp(s, 3.14, 3.27)),
      carRope: Math.max(0.07 * smooth(ramp(s, 3.25, 3.32)), smooth(ramp(s, 4.19, 4.37))),
    };
  };
}

/* ---------- camera ---------- */

export interface View {
  x: number;
  y: number;
  z: number;
  /** Degrees around the lift. 0 looks straight at the doors. */
  az: number;
  el: number;
  /** Size of the area, in metres, that must fit the free part of the screen. */
  w: number;
  h: number;
}

type Key = [number, ...number[]];

//        s     x     y     z     az   el   w    h
const KEYS: Key[] = [
  [0.0, -0.3, HERO_Y + 1.74, 0.0, 30, 12, 5.7, 6.36],
  [0.08, -0.28, HERO_Y + 1.7, 0.0, 31, 12, 5.6, 6.3],
  [0.32, 0.0, 8.0, -0.1, 37, 15, 4.4, 5.6],
  [0.58, 0.0, 0.95, -0.15, 41, 13, 3.2, 4.4],
  [0.96, 0.0, 1.05, -0.15, 46, 9, 3.1, 4.3],
  [1.2, 0.0, 4.3, -0.15, 50, 4, 3.1, 4.6],
  [1.44, 0.0, 7.9, -0.2, 46, 9, 3.0, 4.0],
  [1.62, 0.02, 9.62, -0.28, 38, 13, 2.7, 2.6],
  [2.0, 0.02, 9.6, -0.28, 34, 14, 2.6, 2.5],
  [2.42, 0.02, 9.6, -0.28, 45, 17, 2.6, 2.5],
  [2.66, 0.0, 6.25, -0.5, 25, 9, 2.9, 3.7],
  [2.94, 0.0, 6.35, -0.5, 18, 10, 2.8, 3.5],
  [3.15, 0.0, 9.42, -0.3, 11, 13, 2.2, 2.35],
  [3.4, 0.0, 9.4, -0.3, 6, 15, 2.1, 2.3],
  [3.72, 0.0, 1.5, 0.0, 44, 6, 3.2, 4.5],
  [4.3, 0.0, 1.2, 0.0, 35, 2, 3.1, 4.3],
  [4.7, 0.0, 1.25, 0.4, 17, 5, 3.4, 4.2],
  [5.34, 0.0, 1.25, 0.35, 15, 5, 3.2, 3.9],
  [5.8, 0.0, 1.3, 0.5, 16, 6, 3.4, 4.0],
  [6.3, 0.0, 1.2, 0.5, 19, 6, 3.3, 3.7],
  [6.9, 0.0, 1.08, 0.3, 20, 4.5, 2.7, 3.0],
  [7.3, 0.0, 1.08, 0.3, 15, 3.5, 2.5, 2.8],
  [7.96, 0.0, 4.4, 0.0, 33, 6, 4.0, 12.7],
  [LAST, 0.0, 4.4, 0.0, 36, 6, 4.0, 12.7],
];

const times = KEYS.map((k) => k[0]);
const channels = [1, 2, 3, 4, 5, 6, 7].map((c) =>
  curve(
    times,
    KEYS.map((k) => k[c]),
  ),
);

/** Where the camera is at scroll time s. `calm` keeps the angle fixed for people who prefer less motion. */
export function viewAt(s: number, calm: boolean): View {
  const [x, y, z, az, el, w, h] = channels.map((f) => f(s));
  return calm ? { x, y, z, az: 32, el: 10, w: w * 1.1, h: h * 1.1 } : { x, y, z, az, el, w, h };
}
