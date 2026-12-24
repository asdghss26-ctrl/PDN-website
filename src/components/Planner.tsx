import type { CSSProperties } from "react";
import { LIFT_TYPES } from "../content";
import { resolvePlan, type Plan } from "../lib/plan";
import { cn } from "../utils/cn";
import { PlanDrawing, SectionDrawing } from "./drawings";

interface Props {
  plan: Plan;
  onChange: (plan: Plan) => void;
}

export function Planner({ plan, onChange }: Props) {
  const { type, size, duty, travel, title, seconds } = resolvePlan(plan);
  const fill = `${((plan.floors - 2) / (type.maxFloors - 2)) * 100}%`;
  const facts = [
    ["Rated Load Capacity", `${size.kg} kg (${size.persons} Persons)`],
    ["Clear Door Opening", `${size.door} mm (Center / Side Auto)`],
    ["Rated Travel Speed", `${duty.speed.toFixed(2)} m/sec`],
    ["Bottom to Top, Approx.", `${seconds} seconds`],
  ];

  return (
    <section id="plan" data-tone="paper" className="bg-paper px-5 pb-20 pt-24 md:px-12 md:pb-28 md:pt-32">
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div>
          <span className="inline-block rounded-[3px] bg-ink/10 px-3 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
            Architectural & Civil Shaft Sizing
          </span>
          <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Select your lift parameters
          </h2>
          <p className="mt-4 max-w-[44ch] text-ink/85">
            Choose your elevator application and required passenger capacity. The interactive civil drawing dynamically renders internal car dimensions and recommended shaft clear openings to scale.
          </p>

          <fieldset className="mt-8">
            <legend className="font-semibold text-sm uppercase tracking-wider text-ink/70">Application / Elevator Type</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 2xl:grid-cols-4">
              {LIFT_TYPES.map((t) => (
                <label key={t.id} className="relative">
                  <input
                    type="radio"
                    name="type"
                    className="peer sr-only"
                    checked={plan.type === t.id}
                    onChange={() => onChange({ type: t.id, size: t.startSize, floors: t.startFloors })}
                  />
                  <span className="block rounded-[3px] border-2 border-ink/30 px-3 py-3 text-center font-semibold text-sm leading-tight transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3">
                    {t.name}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 min-h-[2.5em] max-w-[44ch] text-sm text-ink/80">{type.where}</p>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="font-semibold text-sm uppercase tracking-wider text-ink/70">
              {type.unit === "kg" ? "Rated Payload Capacity (kg)" : "Rated Passenger Capacity"}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {type.sizes.map((s, i) => (
                <label key={s.label} className="relative">
                  <input
                    type="radio"
                    name="size"
                    className="peer sr-only"
                    checked={plan.size === i}
                    onChange={() => onChange({ ...plan, size: i })}
                  />
                  <span
                    data-lit={plan.size === i}
                    className={cn(
                      "call h-13 min-w-13 text-base peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4",
                      type.unit === "kg" && "px-4",
                    )}
                  >
                    {s.label} {type.unit === "persons" ? "P" : "kg"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 max-w-md">
            <label htmlFor="floors" className="flex items-baseline justify-between font-semibold">
              <span>Number of Floors / Landings (G+{plan.floors - 1})</span>
              <output htmlFor="floors" className="font-display text-2xl leading-none text-drive">
                {plan.floors} Stops
              </output>
            </label>
            <input
              id="floors"
              type="range"
              min={2}
              max={type.maxFloors}
              value={plan.floors}
              onChange={(e) => onChange({ ...plan, floors: Number(e.target.value) })}
              className="floors mt-2"
              style={{ "--fill": fill } as CSSProperties}
            />
            <div className="flex justify-between text-xs text-ink/60 font-mono mt-1">
              <span>2 Stops (G+1)</span>
              <span>{type.maxFloors} Stops (G+{type.maxFloors - 1})</span>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-[3px] bg-nil border border-ink/15 shadow-sm overflow-hidden">
            <div className="px-5 pt-6 sm:px-7 sm:pt-7" aria-live="polite">
              <span className="text-xs uppercase tracking-wider font-semibold text-drive">GA Structural Configuration</span>
              <p className="font-display text-xl leading-tight md:text-2xl mt-0.5">
                {title[0].toUpperCase() + title.slice(1)}
              </p>
              <p className="mt-1.5 text-sm text-ink/80">
                Recommended Civil Shaft:{" "}
                <strong className="font-semibold text-ink">
                  {size.shaft[0]} mm (W) × {size.shaft[1]} mm (D)
                </strong>
                , Total Travel: <strong className="font-semibold text-ink">{(travel / 1000).toFixed(1)} m</strong>
              </p>
            </div>
            <div className="grid items-end gap-x-2 px-3 sm:grid-cols-[540fr_330fr] sm:px-6">
              <PlanDrawing type={type} size={size} />
              <SectionDrawing
                type={type}
                size={size}
                floors={plan.floors}
                pit={duty.pit}
                headroom={duty.headroom}
              />
            </div>
            <dl className="mt-4 grid grid-cols-2 border-t border-ink/20 xl:grid-cols-4 bg-ink/5">
              {facts.map(([name, value]) => (
                <div key={name} className="px-5 py-3.5 sm:px-6 border-b sm:border-b-0 border-ink/10">
                  <dt className="text-xs text-ink/70 font-medium">{name}</dt>
                  <dd className="mt-0.5 text-base font-semibold leading-tight text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
            <p className="max-w-[52ch] text-sm text-ink/75 leading-relaxed">
              Standard dimensions compliant with IS 14665 & EN 81. PDN Elevators also engineers custom reduced-pit (down to 300 mm) and low-headroom MRL configurations for existing villas.
            </p>
            <a href="#contact" className="doors shrink-0">
              Get Official Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
