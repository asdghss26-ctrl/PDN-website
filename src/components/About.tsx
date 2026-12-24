import { COMPANY } from "../content";
import { routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  overview: string;
  tone?: "paper" | "nil";
}

export function About({ overview, tone = "paper" }: Props) {
  return (
    <section
      id="about"
      data-tone={tone}
      className={cn(
        "border-t border-ink/15 px-5 pb-16 text-ink md:px-12 md:pb-24",
        tone === "nil" ? "bg-nil pt-20 md:pt-24" : "bg-paper pt-28 md:pt-36",
      )}
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            About Us
          </p>
          <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
            {COMPANY.fullName}
          </h2>
          <div className="mt-6 overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
            <img
              src="/images/showcase/03w4YLJsA9WMiPf5cUjPw.webp"
              alt="PDN Elevators engineering and manufacturing"
              width={1920}
              height={1280}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="max-w-[62ch] text-[1.04rem] leading-relaxed text-ink/85">
            {overview}
          </p>
          <dl className="mt-8 grid gap-6 border-t border-ink/20 pt-6 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Based in
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">{COMPANY.city}</dd>
              <p className="mt-0.5 text-sm text-ink/75">Tamil Nadu, India</p>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Owner
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">
                {COMPANY.proprietor}
              </dd>
              <p className="mt-0.5 text-sm text-ink/75">7+ years experience</p>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Contact
              </dt>
              <dd className="mt-1.5 font-display text-base leading-tight">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className="underline decoration-ink/30 underline-offset-4 hover:text-drive"
                >
                  {COMPANY.phone}
                </a>
              </dd>
              <p className="mt-0.5 truncate text-xs text-ink/75">{COMPANY.email}</p>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Pricing
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">
                {COMPANY.pricing}
              </dd>
              <p className="mt-0.5 text-sm text-ink/75">Custom specifications</p>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink/15 pt-6">
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
            <a
              href={routeHref("/products")}
              className="inline-flex min-h-[44px] items-center border-b-2 border-ink/30 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Browse all products →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
