import { routeHref } from "../lib/router";
import { withoutMaintenanceCaveat } from "../utils/copy";
import { SectionHeading } from "./SectionHeading";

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
    <section id="services" className="bg-page py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          label="Services"
          title="Installation, maintenance and modernisation"
          action={
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
          }
        />

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((service) => (
            <li key={service.name} className="card flex flex-col">
              <h3 className="font-display text-lg leading-tight">{service.name}</h3>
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
