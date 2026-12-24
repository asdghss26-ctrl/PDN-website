import type { RefObject } from "react";
import { STEPS } from "../content";
import { goToStep } from "../lib/scroll";
import { cn } from "../utils/cn";

const STOPS = ["Start", ...STEPS.map((s) => s.name)];

export interface IndicatorRefs {
  car: RefObject<HTMLDivElement | null>;
  weight: RefObject<HTMLDivElement | null>;
  carRope: RefObject<HTMLDivElement | null>;
  weightRope: RefObject<HTMLDivElement | null>;
}

/**
 * Progress through the build, drawn as a small lift: the car rides down as you scroll
 * and the counterweight comes up. Every stop is a button.
 */
export function Indicator({ active, refs }: { active: number; refs: IndicatorRefs }) {
  return (
    <nav
      aria-label="Steps of the build"
      className="absolute right-1 top-[30%] h-[42%] -translate-y-1/2 wide:right-7 wide:top-1/2 wide:h-[54%]"
    >
      <div className="relative h-full w-9">
        <div className="absolute -top-4 left-[9px] size-4 rounded-full border-[3px] border-turn bg-current/80" />
        <div ref={refs.weightRope} className="absolute left-[9px] top-0 h-full w-px origin-top bg-current" />
        <div ref={refs.carRope} className="absolute left-[23px] top-0 h-full w-px origin-top bg-current" />
        <div ref={refs.weight} className="absolute left-0 top-0 h-full w-full">
          <div className="absolute left-[6px] top-0 h-3.5 w-[7px] -translate-y-1/2 rounded-[1px] bg-current" />
        </div>
        <ol className="absolute inset-y-0 right-0 w-6">
          {STOPS.map((name, i) => (
            <li
              key={name}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${(i / (STOPS.length - 1)) * 100}%` }}
            >
              <button
                type="button"
                onClick={() => goToStep(i)}
                aria-current={active === i ? "step" : undefined}
                className="group relative grid h-7 w-6 place-items-center"
              >
                <span className="h-0.5 w-2.5 translate-x-0.5 bg-current opacity-55 transition-all group-hover:w-4 group-hover:opacity-100" />
                <span
                  className={cn(
                    "pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-[3px] bg-ink px-2 py-1 text-sm font-medium text-paper opacity-0 transition-opacity",
                    "group-hover:opacity-100 group-focus-visible:opacity-100 wide:block",
                  )}
                >
                  {name}
                </span>
                <span className="sr-only wide:hidden">{name}</span>
              </button>
            </li>
          ))}
        </ol>
        <div ref={refs.car} className="pointer-events-none absolute left-0 top-0 h-full w-full">
          <div className="absolute left-[16px] top-0 h-[22px] w-[15px] -translate-y-1/2 rounded-[2px] border-2 border-ink bg-turn" />
        </div>
      </div>
    </nav>
  );
}
