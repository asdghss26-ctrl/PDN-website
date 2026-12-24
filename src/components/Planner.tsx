import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LIFT_TYPES } from "../content";
import { planText, resolvePlan, type Plan } from "../lib/plan";
import { cn } from "../utils/cn";
import { PlanDrawing, SectionDrawing } from "./drawings";

interface Props {
  plan: Plan;
  onChange: (plan: Plan) => void;
}

export function Planner({ plan, onChange }: Props) {
  const { type, size, duty, travel, title, seconds } = resolvePlan(plan);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const fill = `${((plan.floors - 2) / (type.maxFloors - 2)) * 100}%`;
  const facts: [string, string][] = [
    ["Rated load", `${size.kg} kg (${size.persons} persons)`],
    ["Door opening", `${size.door} mm clear`],
    ["Rated speed", `${duty.speed.toFixed(2)} m/s`],
    ["Bottom to top", `~${seconds} sec`],
  ];

  async function copySpecs() {
    try {
      await navigator.clipboard.writeText(planText(plan));
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="plan" data-tone="paper" className="min-h-[calc(100svh-10rem)] bg-paper px-5 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36">
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Shaft & car sizing
          </p>
          <h2 className="mt-3 max-w-[13ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Plan your lift
          </h2>
          <p className="mt-4 max-w-[42ch] text-ink/80">
            Pick a lift type, capacity and number of stops. The plan and section update to scale with the clear shaft dimensions we build to.
          </p>

          <fieldset className="mt-9">
            <legend className="text-xs font-semibold tracking-[0.12em] text-ink/65 uppercase">
              Lift type
            </legend>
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
                  <span className="block rounded-[3px] border-2 border-ink/25 px-3 py-3 text-center text-sm font-semibold leading-tight transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3">
                    {t.name}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 min-h-[1.6em] max-w-[42ch] text-sm text-ink/75">{type.where}</p>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="text-xs font-semibold tracking-[0.12em] text-ink/65 uppercase">
              {type.unit === "kg" ? "Payload (kg)" : "Capacity (persons)"}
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
                      "call h-13 min-w-13 text-[0.95rem] tabular-nums peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4",
                      type.unit === "kg" && "px-4",
                    )}
                  >
                    {s.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-9 max-w-md">
            <label htmlFor="floors" className="flex items-baseline justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-ink/65 uppercase">
                Stops · G+{plan.floors - 1}
              </span>
              <output htmlFor="floors" className="font-display text-2xl leading-none tabular-nums text-drive">
                {plan.floors}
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
            <div className="mt-1 flex justify-between font-mono text-xs tabular-nums text-ink/55">
              <span>G+1</span>
              <span>G+{type.maxFloors - 1}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="overflow-hidden rounded-[3px] border border-ink/15 bg-nil">
            <div className="flex flex-wrap items-start justify-between gap-4 px-5 pt-6 sm:px-7 sm:pt-7" aria-live="polite">
              <div>
                <p className="font-display text-xl leading-tight md:text-2xl">
                  {title[0].toUpperCase() + title.slice(1)}
                </p>
                <p className="mt-1.5 text-sm tabular-nums text-ink/75">
                  Shaft{" "}
                  <strong className="font-semibold text-ink">
                    {size.shaft[0]} × {size.shaft[1]} mm
                  </strong>{" "}
                  · Travel{" "}
                  <strong className="font-semibold text-ink">{(travel / 1000).toFixed(1)} m</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={copySpecs}
                className="rounded-[3px] border border-ink/30 px-3 py-1.5 text-xs font-semibold tracking-wide text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {copied ? "Copied" : "Copy specs"}
              </button>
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

            <dl className="mt-4 grid grid-cols-2 divide-x divide-ink/12 border-t border-ink/15 bg-ink/[0.04] xl:grid-cols-4">
              {facts.map(([name, value], i) => (
                <div
                  key={name}
                  className={cn(
                    "px-5 py-3.5 sm:px-6",
                    i < 2 && "border-b border-ink/12 xl:border-b-0",
                  )}
                >
                  <dt className="text-xs font-medium text-ink/65">{name}</dt>
                  <dd className="mt-0.5 text-[0.95rem] font-semibold leading-tight tabular-nums text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
            <p className="max-w-[50ch] text-sm leading-relaxed text-ink/70">
              Guide figures to IS 14665 &amp; EN 81. Reduced-pit (from 300 mm) and low-headroom MRL builds available for existing homes and retrofits.
            </p>
            <a href="#/contact" className="doors shrink-0">
              Get a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
