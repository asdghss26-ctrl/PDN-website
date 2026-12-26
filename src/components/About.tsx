import { COMPANY } from "../content";
import { routeHref } from "../lib/router";
import { SectionHeading } from "./SectionHeading";

interface Props {
  overview: string;
}

export function About({ overview }: Props) {
  return (
    <section id="about" className="bg-page pb-16 pt-24 md:pb-24 md:pt-28">
      <div className="container-page">
        <SectionHeading
          label="About Us"
          title={COMPANY.fullName}
          line={COMPANY.location}
          action={
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
          }
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <p className="max-w-[62ch] text-base leading-relaxed text-ink/85">
            {overview}
          </p>
          <dl className="grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-3">
            <div>
              <dt className="section-label">Based in</dt>
              <dd className="mt-2 font-display text-lg leading-tight">{COMPANY.city}</dd>
              <p className="text-sm text-ink/80">Tamil Nadu, India</p>
            </div>
            <div>
              <dt className="section-label">Owner</dt>
              <dd className="mt-2 font-display text-lg leading-tight">
                {COMPANY.proprietor}
              </dd>
            </div>
            <div>
              <dt className="section-label">Pricing</dt>
              <dd className="mt-2 font-display text-lg leading-tight">
                {COMPANY.pricing}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
