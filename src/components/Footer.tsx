import { COMPANY, NAV } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { cn } from "../utils/cn";
import { Logo } from "./Logo";

export function Footer({ activeRoute }: { activeRoute: RoutePath }) {
  return (
    <footer data-tone="night" className="bg-night px-5 py-12 text-pale md:px-12 md:py-16">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 border-b border-pale/15 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href={routeHref("/")} aria-label={`${COMPANY.name}, home`} className="inline-flex min-h-[44px] items-center">
              <Logo />
            </a>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-pale/75">
              {COMPANY.fullName}. Manufacturer of passenger and goods lifts based in Chennai, Tamil Nadu, India. New installations, maintenance and modernisation of lifts.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Based in
            </h2>
            <address className="mt-3 space-y-1 text-sm leading-relaxed not-italic text-pale/75">
              <p>{COMPANY.city}</p>
              <p>Tamil Nadu, India</p>
              <p className="pt-2 text-xs text-pale/60">Owner: {COMPANY.proprietor}</p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Enquiries
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-pale/75">
              <li>{COMPANY.pricing}</li>
              <li>Maintenance: {COMPANY.maintenanceStates}</li>
              <li className="text-xs text-pale/60">Options vary by model.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 pt-8">
          <p className="text-sm text-pale/60">
            © {new Date().getFullYear()} {COMPANY.name}
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-pale/85">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={activeRoute === item.path ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] min-w-[44px] items-center justify-center underline underline-offset-4 transition-colors",
                      activeRoute === item.path
                        ? "text-turn decoration-turn"
                        : "decoration-transparent hover:decoration-current",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold hover:text-turn"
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
