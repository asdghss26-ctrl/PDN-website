import { COMPANY, PROCESS } from "../content";
import { withoutMaintenanceCaveat } from "../utils/copy";

/** Clean, professional six-step engineering and delivery overview. */
export function Process() {
  return (
    <section
      id="process"
      data-tone="nil"
      className="border-t border-ink/15 bg-nil px-5 pb-16 pt-14 md:px-12 md:pb-24 md:pt-16"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-door uppercase">
              Engineering process
            </p>
            <h2 className="mt-2.5 max-w-[18ch] font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.04] tracking-[-0.015em]">
              From enquiry to installation and support
            </h2>
          </div>
          <p className="max-w-[46ch] pb-1 text-sm leading-relaxed text-ink/80 md:text-[0.98rem]">
            {COMPANY.fullName} is based in {COMPANY.location}. We manufacture passenger and goods lifts and work with homeowners and operators of hotels, hospitals, offices, shops, factories and warehouses.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col rounded-[3px] border border-ink/20 border-t-2 border-t-door bg-paper p-6 transition-colors hover:border-ink"
            >
              <span className="font-mono text-xs font-semibold tracking-wider text-door">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl leading-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                {withoutMaintenanceCaveat(step.text)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
