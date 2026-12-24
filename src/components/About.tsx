import { COMPANY } from "../content";

interface Props {
  overview: string;
}

export function About({ overview }: Props) {
  return (
    <section
      id="about"
      data-tone="paper"
      className="bg-paper px-5 pb-16 pt-24 text-ink md:px-12 md:pb-20 md:pt-28"
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            About Us
          </p>
          <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
            {COMPANY.fullName}
          </h2>
          <img
            src="/images/showcase/03w4YLJsA9WMiPf5cUjPw.webp"
            alt="PDN Elevators engineering and manufacturing"
            width={1920}
            height={1280}
            loading="lazy"
            decoding="async"
            className="mt-6 aspect-[3/2] w-full rounded-[3px] object-cover"
          />
        </div>
        <div>
          <p className="max-w-[62ch] text-[1.02rem] leading-relaxed text-ink/85">
            {overview}
          </p>
          <dl className="mt-8 grid gap-6 border-t border-ink/20 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Based in
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">{COMPANY.city}</dd>
              <p className="text-sm text-ink/75">Tamil Nadu, India</p>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Owner
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">
                {COMPANY.proprietor}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Pricing
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-tight">
                {COMPANY.pricing}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
