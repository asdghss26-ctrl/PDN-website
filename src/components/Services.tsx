import { routeHref } from "../lib/router";
import { withoutMaintenanceCaveat } from "../utils/copy";

export interface ServiceItem {
  name: string;
  detail: string;
}

interface Props {
  items: ServiceItem[];
}

export function Services({ items }: Props) {
  if (!items.length) return null;

  return (
    <section
      id="services"
      data-tone="nil"
      className="bg-nil px-5 py-16 text-ink md:px-12 md:py-20"
    >
      <div data-reveal className="reveal mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-door uppercase">
              Services
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
              Installation, maintenance and modernisation
            </h2>
          </div>
          <a
            href={routeHref("/contact")}
            className="inline-flex min-h-[44px] items-center border-b-2 border-door text-sm font-semibold text-door transition-colors hover:text-ink"
          >
            Request a quote
          </a>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((service) => (
            <li key={service.name} className="lift-card rounded-[3px] border border-ink/10 border-t-2 border-t-brass bg-white/70 p-5">
              <h3 className="font-display text-xl leading-tight">{service.name}</h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink/80">
                {withoutMaintenanceCaveat(service.detail)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
