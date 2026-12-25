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
      data-tone="nil"
      className="bg-nil px-5 pb-16 pt-28 text-ink md:px-12 md:pb-20 md:pt-36"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-b border-ink/15 pb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-door uppercase">
              Services &amp; Support
            </p>
            <h2 className="mt-2.5 max-w-[20ch] font-display text-[clamp(1.9rem,3.8vw,3.25rem)] leading-[1.03] tracking-[-0.015em]">
              Installation, maintenance and modernisation
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink/80">
              End-to-end vertical mobility engineering from our Chennai manufacturing unit—supporting residential, commercial, hospital, and industrial buildings.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={routeHref("/contact")} className="doors">
              Request a service quote
            </a>
            <a
              href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-ink/25 bg-paper/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((service) => {
            const meta = SERVICE_META[service.name];
            return (
              <li
                key={service.name}
                className="group flex flex-col overflow-hidden rounded-[3px] border border-ink/20 bg-paper transition-colors hover:border-ink"
              >
                {meta && (
                  <div className="overflow-hidden border-b border-ink/15 bg-ink/5">
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  {meta && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-door">
                        {meta.code}
                      </span>
                      <span className="rounded-[2px] bg-nil px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-ink/80 uppercase">
                        {meta.tag}
                      </span>
                    </div>
                  )}

                  <h3 className="mt-3 font-display text-2xl leading-tight">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                    {withoutMaintenanceCaveat(service.detail)}
                  </p>

                  {meta && (
                    <ul className="mt-5 space-y-2 border-t border-ink/15 pt-4 text-sm text-ink/85">
                      {meta.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-door"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 pt-2">
                    <a
                      href={routeHref("/contact")}
                      className="inline-flex min-h-[40px] items-center border-b-2 border-door text-sm font-semibold text-door transition-colors hover:text-ink"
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
        <dl className="mt-10 grid gap-5 rounded-[3px] border border-ink/20 bg-paper/75 p-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-door uppercase">
              Manufacturing Hub
            </dt>
            <dd className="mt-1.5 font-display text-lg">Chennai, Tamil Nadu</dd>
            <p className="mt-1 text-xs text-ink/75">
              Custom fabrication for residential, commercial &amp; industrial lifts.
            </p>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-door uppercase">
              Maintenance Coverage
            </dt>
            <dd className="mt-1.5 font-display text-lg">4 Southern States</dd>
            <p className="mt-1 text-xs text-ink/75">
              {COMPANY.maintenanceStates}.
            </p>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-[0.12em] text-door uppercase">
              Direct Engineering Desk
            </dt>
            <dd className="mt-1.5 font-display text-lg">{COMPANY.phone}</dd>
            <p className="mt-1 text-xs text-ink/75">
              {COMPANY.email} · {COMPANY.pricing}
            </p>
          </div>
        </dl>
      </div>
    </section>
  );
}
