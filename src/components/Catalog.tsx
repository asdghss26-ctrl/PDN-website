import { CATALOG, LIFT_TYPES, SERVICES, type LiftType } from "../content";
import type { Plan } from "../lib/plan";
import { navigate, routeHref } from "../lib/router";

interface Props {
  onSelectType: (plan: Plan) => void;
}

export function Catalog({ onSelectType }: Props) {
  function openInPlanner(id: LiftType["id"]) {
    const match = LIFT_TYPES.find((t) => t.id === id);
    if (!match) return;
    onSelectType({ type: match.id, size: match.startSize, floors: match.startFloors });
    navigate("/planner");
  }

  return (
    <section
      id="range"
      data-tone="night"
      className="min-h-[calc(100svh-10rem)] bg-night px-5 pb-20 pt-28 text-pale md:px-12 md:pb-28 md:pt-36"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Product range
            </p>
            <h2 className="mt-3 max-w-[15ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
              Built for every shaft
            </h2>
          </div>
          <p className="max-w-[44ch] pb-1 text-[0.98rem] text-pale/75">
            Every lift we manufacture, supply and install across Chennai and Tamil Nadu — from single-phase home elevators to 5-tonne industrial freight hoists.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-pale/15 border-y border-pale/15">
          {CATALOG.map((item) => (
            <li
              key={item.code}
              className="group grid gap-x-8 gap-y-2 py-6 transition-colors hover:bg-pale/[0.03] md:grid-cols-[3.5rem_minmax(0,1.2fr)_minmax(0,1.5fr)_auto] md:items-baseline md:px-2"
            >
              <span className="font-mono text-xs tabular-nums text-turn">{item.code}</span>
              <div>
                <h3 className="font-display text-lg leading-tight md:text-xl">{item.name}</h3>
                <p className="mt-1 font-mono text-xs tabular-nums text-pale/60">{item.spec}</p>
              </div>
              <p className="max-w-[52ch] text-sm leading-relaxed text-pale/80">{item.summary}</p>
              <div className="md:text-right">
                {item.planType ? (
                  <button
                    type="button"
                    onClick={() => openInPlanner(item.planType!)}
                    className="text-sm font-semibold text-turn underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-turn"
                  >
                    Size in planner →
                  </button>
                ) : (
                  <a
                    href={routeHref("/contact")}
                    className="text-sm font-semibold text-pale/85 underline decoration-pale/30 underline-offset-4 transition-colors hover:text-turn hover:decoration-turn"
                  >
                    Request spec →
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
          {SERVICES.map((service) => (
            <div key={service.name} className="border-t-2 border-turn pt-5">
              <h3 className="font-display text-lg leading-tight">{service.name}</h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-pale/75">
                {service.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
