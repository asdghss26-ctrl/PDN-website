import { COMPANY } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { Logo } from "./Logo";

export function Footer({ activeRoute: _activeRoute }: { activeRoute: RoutePath }) {
  return (
    <footer data-tone="night" className="bg-night px-4 pb-20 pt-6 text-pale sm:px-5 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-2 gap-5 border-b border-pale/15 pb-5 md:gap-10 md:pb-12 lg:grid-cols-4">
          <div className="col-span-2">
            <a href={routeHref("/")} aria-label={`${COMPANY.name}, home`} className="inline-flex min-h-[44px] items-center">
              <Logo />
            </a>
            <p className="mt-2 max-w-[40ch] text-xs leading-relaxed text-pale/85 md:mt-4 md:text-sm">
              {COMPANY.fullName}. Manufacturer of passenger and goods lifts based in Chennai, Tamil Nadu, India. New installations, maintenance and modernisation of lifts.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-turn uppercase md:text-xs">
              Based in
            </h2>
            <address className="mt-1.5 space-y-0.5 text-xs leading-relaxed not-italic text-pale/85 md:mt-3 md:space-y-1 md:text-sm">
              <p>{COMPANY.city}, Tamil Nadu</p>
              <p className="text-pale/80 md:pt-1">Owner: {COMPANY.proprietor}</p>
            </address>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-turn uppercase md:text-xs">
              Enquiries
            </h2>
            <ul className="mt-1.5 space-y-0.5 text-xs text-pale/85 md:mt-3 md:space-y-1.5 md:text-sm">
              <li>{COMPANY.pricing}</li>
              <li className="text-pale/80">{COMPANY.maintenanceStates}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-4 md:pt-8">
          <p className="text-xs text-pale/80 md:text-sm">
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
