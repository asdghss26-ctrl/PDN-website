import { COMPANY } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { Logo } from "./Logo";

export function Footer({ activeRoute: _activeRoute }: { activeRoute: RoutePath }) {
  return (
    <footer data-tone="night" className="bg-night px-4 pb-24 pt-8 text-pale sm:px-5 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-6 border-b border-pale/15 pb-8 md:grid-cols-2 md:gap-10 md:pb-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href={routeHref("/")} aria-label={`${COMPANY.name}, home`} className="inline-flex min-h-[44px] items-center">
              <Logo />
            </a>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-pale/75 md:mt-4">
              {COMPANY.fullName}. Manufacturer of passenger and goods lifts based in Chennai, Tamil Nadu, India. New installations, maintenance and modernisation of lifts.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Based in
            </h2>
            <address className="mt-2 space-y-1 text-sm leading-relaxed not-italic text-pale/75 md:mt-3">
              <p>{COMPANY.city}</p>
              <p>Tamil Nadu, India</p>
              <p className="pt-1 text-xs text-pale/60 md:pt-2">Owner: {COMPANY.proprietor}</p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Enquiries
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-pale/75 md:mt-3 md:space-y-2">
              <li>{COMPANY.pricing}</li>
              <li>Maintenance: {COMPANY.maintenanceStates}</li>
              <li className="text-xs text-pale/60">Options vary by model.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4 pt-6 md:pt-8">
          <p className="text-sm text-pale/60">
            © {new Date().getFullYear()} {COMPANY.name}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex min-h-[44px] items-center gap-3 text-sm font-semibold hover:text-turn"
          >
            Top
            <span className="call size-10 group-hover:border-turn group-hover:bg-turn group-hover:text-ink">
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                <path d="M10 3 18 16H2z" fill="currentColor" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
