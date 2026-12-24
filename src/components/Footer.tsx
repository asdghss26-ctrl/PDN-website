import { COMPANY, NAV } from "../content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer data-tone="night" className="bg-night px-5 py-12 text-pale md:px-12 md:py-16">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-pale/15">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-[42ch] text-sm text-pale/80 leading-relaxed">
              {COMPANY.fullName} is an IndiaMART TrustSeal verified manufacturer and engineering service provider of high-grade automatic passenger elevators, residential home lifts, hospital bed lifts, and industrial goods hoists.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-pale/60">
              <span className="rounded-[2px] bg-pale/10 px-2.5 py-1 font-mono">GSTIN: {COMPANY.gstin}</span>
              <span className="rounded-[2px] bg-pale/10 px-2.5 py-1">Est. 2016</span>
              <span className="rounded-[2px] bg-pale/10 px-2.5 py-1">Proprietorship</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-turn">Works & Office</h4>
            <p className="mt-3 text-sm text-pale/80 leading-relaxed">
              {COMPANY.address.line1}<br />
              {COMPANY.address.line2}<br />
              {COMPANY.address.city}<br />
              <span className="text-xs text-pale/60">{COMPANY.address.landmark}</span>
            </p>
            <p className="mt-3 text-sm font-semibold text-turn">
              {COMPANY.proprietor} (Managing Director)
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-turn">Direct Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-pale/80">
              <li>
                <a href={COMPANY.phoneLink} className="font-semibold text-white hover:text-turn underline">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY.altPhoneLink} className="hover:text-turn">
                  {COMPANY.altPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-turn underline">
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a href="https://www.pdnelevators.com" target="_blank" rel="noopener noreferrer" className="text-xs text-turn underline">
                  www.pdnelevators.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="text-sm text-pale/70">
            © {new Date().getFullYear()} {COMPANY.fullName}. All rights reserved.
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="underline decoration-transparent underline-offset-4 hover:decoration-current">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#build" className="group flex items-center gap-3 text-sm font-semibold hover:text-turn">
            Back to Top
            <span className="call size-10 group-hover:border-turn group-hover:bg-turn group-hover:text-ink">
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                <path d="M10 3 18 16H2z" fill="currentColor" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
