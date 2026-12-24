import { CWT_BASE, FLOORS, FLOOR_NAMES, TRAVEL } from "./dims";
import type { Arrow } from "../lib/matrix";

export type RidePhase =
  "parked" | "closing" | "moving" | "opening" | "snapping" | "falling" | "held" | "recovering";

export interface RideStatus {
  phase: RidePhase;
  /** Floor the car is at, or passing. */
  floor: number;
  /** Floor it is heading for. */
  target: number;
  arrow: Arrow;
  /** Metres the car fell before the safety gear held it. */
  drop: number;
}

const G = 9.81;
/** The fall is over in under half a second, so it plays back slowed down. */
const SLOW = 0.4;
const TRIP_SPEED = 1.75;
const GRIP = 11;

const clamp01 = (k: number) => Math.min(1, Math.max(0, k));
const smoother = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
const balance = (y: number) => CWT_BASE + (TRAVEL - y);

/** The working lift: doors, travel, and what happens when the ropes are cut. */
export function createRide(onChange: (status: RideStatus) => void) {
  let phase: RidePhase = "parked";
  let t = 0;
  let y = 0;
  let door = 1;
  let floor = 0;
  let target = 0;
  let queued: number | null = null;
  let from = 0;
  let duration = 1;
  let cutNext = false;
  let cut = false;
  let v = 0;
  let gripped = false;
  let drop = 0;
  let snapY = 0;
  let cwtFall = 0;
  let cwtV = 0;
  let fallAtReset = 0;
  let recoil = 0;
  let key = "";

  const nearest = () =>
    FLOORS.reduce((best, fy, i) => (Math.abs(fy - y) < Math.abs(FLOORS[best] - y) ? i : best), 0);

  function status(): RideStatus {
    let arrow: Arrow = " ";
    if (phase === "held" || phase === "falling" || phase === "recovering") arrow = "stop";
    else if (phase === "moving" || phase === "closing") {
      if (FLOORS[target] > y + 0.01) arrow = "up";
      else if (FLOORS[target] < y - 0.01) arrow = "down";
    }
    const between = phase === "moving" || cut || cutNext;
    return { phase, floor: between ? nearest() : floor, target, arrow, drop };
  }

  function announce() {
    const s = status();
    const next = `${s.phase}${s.floor}${s.target}${s.arrow}`;
    if (next === key) return;
    key = next;
    onChange(s);
  }

  function enter(next: RidePhase) {
    phase = next;
    t = 0;
    if (next === "moving") {
      from = y;
      duration = 1.5 + Math.abs(FLOORS[target] - y) * 0.5;
    }
    if (next === "falling") {
      cut = true;
      gripped = false;
      v = 0;
      snapY = y;
      cwtFall = 0;
      cwtV = 0;
      recoil = 0;
      drop = 0;
    }
    if (next === "recovering") fallAtReset = cwtFall;
  }

  function call(f: number) {
    if (phase === "snapping" || phase === "falling" || phase === "held" || phase === "recovering") return;
    if (cutNext) return;
    if (phase === "parked") {
      if (f === floor) return;
      target = f;
      enter("closing");
    } else {
      queued = f;
    }
    announce();
  }

  function cutRopes() {
    if (cut || cutNext) return;
    queued = null;
    cutNext = true;
    if (phase === "parked" || phase === "opening") {
      target = floor;
      enter("closing");
    } else if (phase === "moving") {
      enter("snapping");
    }
    announce();
  }

  function reset() {
    if (phase !== "held") return;
    enter("recovering");
    announce();
  }

  /** Back to standing at the ground floor, without any animation. */
  function home() {
    phase = "parked";
    y = 0;
    door = 1;
    floor = target = 0;
    queued = null;
    cut = cutNext = false;
    cwtFall = drop = recoil = 0;
    announce();
  }

  function step(dt: number) {
    t += dt;
    switch (phase) {
      case "parked":
        if (queued !== null) {
          const next = queued;
          queued = null;
          if (next !== floor) {
            target = next;
            enter("closing");
          }
        }
        break;
      case "closing":
        door = clamp01(door - dt / 0.75);
        if (door === 0) enter(cutNext ? "snapping" : "moving");
        break;
      case "moving": {
        const k = clamp01(t / duration);
        y = from + (FLOORS[target] - from) * smoother(k);
        if (k === 1) {
          floor = target;
          enter("opening");
        }
        break;
      }
      case "opening":
        door = clamp01(door + dt / 0.95);
        if (door === 1) enter("parked");
        break;
      case "snapping":
        if (t > 0.55) enter("falling");
        break;
      case "falling": {
        const steps = 6;
        const h = (dt * SLOW) / steps;
        for (let i = 0; i < steps && phase === "falling"; i++) {
          if (!gripped) {
            v += G * h;
            if (v >= TRIP_SPEED) gripped = true;
          } else {
            v -= GRIP * h;
          }
          if (v <= 0) {
            drop = snapY - y;
            phase = "held";
            t = 0;
          } else {
            y -= v * h;
          }
        }
        break;
      }
      case "recovering": {
        const k = smoother(clamp01(t / 1.1));
        cwtFall = fallAtReset * (1 - k);
        recoil = 0.35 * (1 - k);
        if (k === 1) {
          cut = cutNext = false;
          cwtFall = recoil = 0;
          enter("moving");
        }
        break;
      }
    }

    if (cut && (phase === "falling" || phase === "held")) {
      recoil = Math.min(0.35, recoil + dt * 1.6);
      const limit = balance(snapY) - CWT_BASE + 0.16;
      const h = dt * SLOW;
      cwtV += G * h;
      cwtFall += cwtV * h;
      if (cwtFall > limit) {
        cwtFall = limit;
        cwtV = Math.abs(cwtV) > 0.5 ? -cwtV * 0.22 : 0;
      }
    }
    announce();
  }

  return {
    call,
    cut: cutRopes,
    reset,
    home,
    step,
    status,
    get y() {
      return y;
    },
    get door() {
      return door;
    },
    get floor() {
      return floor;
    },
    /** True while the wedges are biting: this is when the rails throw sparks. */
    get biting() {
      return phase === "falling" && gripped;
    },
    /** From the first bite until new ropes are fitted. */
    get gripping() {
      return gripped && (phase === "falling" || phase === "held");
    },
    /** The camera moves in close from the moment the ropes are about to go. */
    get dramatic() {
      return cut || cutNext;
    },
    get moving() {
      return phase !== "parked" && phase !== "held" ? true : cut && cwtV !== 0;
    },
    /** Height of the counterweight while the ropes are cut; otherwise it follows the car. */
    get cwtY() {
      return cut ? balance(phase === "recovering" ? y : snapY) - cwtFall : undefined;
    },
    /** Length missing from the car side of the ropes, in metres. */
    get ropeGap() {
      return cut ? recoil + cwtFall : 0;
    },
  };
}

export type Ride = ReturnType<typeof createRide>;
export const floorName = (i: number) => FLOOR_NAMES[i] ?? "";
