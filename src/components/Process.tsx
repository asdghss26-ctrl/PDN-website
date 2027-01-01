import { COMPANY, PROCESS } from "../content";
import { routeHref } from "../lib/router";
import { withoutMaintenanceCaveat } from "../utils/copy";

const STEP_PHASES = [
  "Consultation",
  "Manufacturing",
  "Installation",
  "Maintenance",
  "Modernisation",
  "Customization",
];

/** Clean, professional six-step engineering and delivery overview. */
export function Process() {
  return (
    <section
      id="process"
      data-tone="nil"
      className="border-t border-sand-border bg-nil px-4 pb-10 pt-10 sm:px-5 md:px-12 md:pb-24 md:pt-16"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4 md:gap-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Engineering workflow
            </p>
            <h2 className="mt-2 max-w-[18ch] font-display text-2xl leading-[1.06] tracking-[-0.015em] md:mt-2.5 md:text-[clamp(1.75rem,3.4vw,2.75rem)] md:leading-[1.04]">
              From enquiry to installation and support
            </h2>
          </div>
          <p className="max-w-[46ch] pb-1 text-base leading-relaxed text-muted md:text-[0.98rem]">
            {COMPANY.fullName} manufactures passenger and goods lifts in Chennai for homeowners and operators of hotels, hospitals, offices, shops, factories and warehouses.
          </p>
        </div>

        <ol className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 lg:grid-cols-3">
          {PROCESS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col rounded-[3px] border border-sand-border border-t-2 border-t-drive bg-card p-3.5 transition-colors hover:border-ink sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-wider text-drive">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="hidden text-[11px] font-semibold tracking-wider text-muted uppercase sm:inline">
                  {STEP_PHASES[i] ?? "Phase"}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base leading-tight text-ink sm:mt-3 sm:text-xl">
                {step.title}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                {withoutMaintenanceCaveat(step.text)}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[3px] border border-sand-border bg-card p-6 md:px-8">
          <div>
            <h3 className="font-display text-xl leading-tight">
              Need a site inspection or lift modernisation quote?
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Share your building floors, shaft dimensions, or existing lift details for a tailored quotation.
            </p>
          </div>
          <a href={routeHref("/contact")} className="doors shrink-0">
            Request a quote
          </a>
        </div>
      </div>
    </section>
  );
}
