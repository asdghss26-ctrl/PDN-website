import { COMPANY } from "../content";
import { routeHref } from "../lib/router";
import { withoutMaintenanceCaveat } from "../utils/copy";

export interface ServiceItem {
  name: string;
  detail: string;
}

interface Props {
  items: ServiceItem[];
}

const SERVICE_META: Record<
  string,
  {
    code: string;
    tag: string;
    image: string;
    alt: string;
    highlights: string[];
  }
> = {
  Installation: {
    code: "01",
    tag: "New Builds & Turnkey",
    image: "/images/products/AbwCaeDXXYC4-jxr1kpk2.webp",
    alt: "PDN Elevators new lift installation",
    highlights: [
      "Shaft layout & site readiness assessment",
      "Passenger, home, hospital & goods lift installation",
      "Full safety testing and commissioning handover",
    ],
  },
  Maintenance: {
    code: "02",
    tag: "4-State AMC Coverage",
    image: "/images/showcase/UIHKUSZmRj1ee6X3hG9o0.webp",
    alt: "PDN Elevators preventive lift maintenance",
    highlights: [
      "Scheduled preventive checks & safety inspections",
      "Coverage across Tamil Nadu, Kerala, Karnataka & Andhra Pradesh",
      "Breakdown response & genuine replacement spares",
    ],
  },
  Modernisation: {
    code: "03",
    tag: "Upgrades & Retrofits",
    image: "/images/products/isj9KwgMH-8AXSx1nOnUt.webp",
    alt: "PDN Elevators old lift modification and modernisation",
    highlights: [
      "Controller, drive & safety-circuit upgrades",
      "Automatic centre-opening & telescopic door retrofits",
      "Stainless steel, glass & wood-finish cabin refurbishments",
    ],
  },
};

export function Services({ items }: Props) {
  if (!items.length) return null;

  return (
    <section
      id="services"
      data-tone="paper"
      className="bg-paper px-4 pb-10 pt-24 text-ink sm:px-5 md:px-12 md:pb-20 md:pt-28"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-sand-border pb-6 md:pb-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Services &amp; Support
            </p>
            <h2 className="mt-2 max-w-[20ch] font-display text-[clamp(1.35rem,5.8vw,2rem)] leading-[1.06] tracking-[-0.015em] md:text-[clamp(1.75rem,3.6vw,3rem)] md:leading-[1.04]">
              Installation, maintenance and modernisation
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted">
              New lift installations, regular maintenance and upgrades for residential, commercial, hospital and industrial buildings from our Chennai workshop.
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-4">
            <a href={routeHref("/contact")} className="doors min-h-[44px] w-full sm:w-auto">
              Request a service quote
            </a>
            <a
              href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[3px] border-2 border-sand-border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-ink sm:w-auto"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>

        {/* Mobile accordion for Services */}
        <div className="mt-6 divide-y divide-sand-border border-y border-sand-border md:hidden">
          {items.map((service, idx) => {
            const meta = SERVICE_META[service.name];
            return (
              <details key={service.name} open={idx === 0} className="group bg-card px-4">
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 font-display text-lg text-ink">
                  <span className="flex items-center gap-2.5">
                    {meta && (
                      <span className="font-mono text-xs font-semibold text-drive">
                        {meta.code}
                      </span>
                    )}
                    <span>{service.name}</span>
                  </span>
                  <span aria-hidden="true" className="text-drive group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <div className="space-y-3 pb-5 pt-1">
                  {meta?.image && (
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      width={800}
                      height={600}
                      decoding="sync"
                      className="h-44 w-full rounded-[3px] object-cover"
                    />
                  )}
                  <p className="text-base leading-relaxed text-muted">
                    {withoutMaintenanceCaveat(service.detail)}
                  </p>
                  {meta && (
                    <ul className="space-y-1.5 border-t border-sand-border pt-3 text-sm text-muted">
                      {meta.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-drive" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href={routeHref("/contact")}
                    className="inline-flex min-h-[44px] items-center border-b-2 border-drive text-sm font-semibold text-drive"
                  >
                    Enquire about {service.name.toLowerCase()} →
                  </a>
                </div>
              </details>
            );
          })}
        </div>

        {/* Desktop 3-column Services grid */}
        <ul className="mt-10 hidden gap-6 md:grid lg:grid-cols-3">
          {items.map((service) => {
            const meta = SERVICE_META[service.name];
            return (
              <li
                key={service.name}
                className="group flex flex-col overflow-hidden rounded-[3px] border border-sand-border bg-card transition-colors hover:border-ink"
              >
                {meta?.image && (
                  <div className="overflow-hidden border-b border-sand-border bg-nil/40">
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      width={800}
                      height={600}
                      decoding="sync"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  {meta && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-drive">
                        {meta.code}
                      </span>
                      <span className="rounded-[2px] bg-nil px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
                        {meta.tag}
                      </span>
                    </div>
                  )}

                  <h3 className="mt-3 font-display text-2xl leading-tight">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {withoutMaintenanceCaveat(service.detail)}
                  </p>

                  {meta && (
                    <ul className="mt-5 space-y-2 border-t border-sand-border pt-4 text-sm text-muted">
                      {meta.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-drive"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 pt-2">
                    <a
                      href={routeHref("/contact")}
                      className="inline-flex min-h-[40px] items-center border-b-2 border-drive text-sm font-semibold text-drive transition-colors hover:text-ink"
                    >
                      Enquire about {service.name.toLowerCase()} →
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Service coverage & engineering support strip */}
        <dl className="mt-10 grid gap-5 rounded-[3px] border border-sand-border bg-nil p-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
              Manufacturing Hub
            </dt>
            <dd className="mt-1.5 font-display text-lg">Chennai, Tamil Nadu</dd>
            <p className="mt-1 text-xs text-muted">
              Custom fabrication for residential, commercial &amp; industrial lifts.
            </p>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
              Maintenance Coverage
            </dt>
            <dd className="mt-1.5 font-display text-lg">4 Southern States</dd>
            <p className="mt-1 text-xs text-muted">
              {COMPANY.maintenanceStates}.
            </p>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
              Direct Engineering Desk
            </dt>
            <dd className="mt-1.5 font-display text-lg">{COMPANY.phone}</dd>
            <p className="mt-1 text-xs text-muted">
              {COMPANY.email} · {COMPANY.pricing}
            </p>
          </div>
        </dl>
      </div>
    </section>
  );
}
