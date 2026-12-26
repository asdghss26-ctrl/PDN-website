import { COMPANY, NAV } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { cn } from "../utils/cn";
import { Logo } from "./Logo";

export function Footer({ activeRoute }: { activeRoute: RoutePath }) {
  return (
    <footer data-tone="night" className="bg-footer py-12 text-pale md:py-16">
      <div className="container-page">
        <div className="grid gap-8 border-b border-pale/20 pb-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href={routeHref("/")}
              aria-label={`${COMPANY.name}, home`}
              className="inline-flex min-h-[44px] items-center"
            >
              <Logo />
            </a>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-pale/85">
              {COMPANY.fullName}. Manufacturer of passenger and goods lifts based in Chennai, Tamil Nadu, India. New installations, maintenance and modernisation of lifts.
            </p>
          </div>

          <div>
            <h2 className="section-label text-accent">Based in</h2>
            <address className="mt-4 space-y-1 text-sm leading-relaxed not-italic text-pale/85">
              <p>{COMPANY.city}</p>
              <p>Tamil Nadu, India</p>
              <p className="pt-2 text-xs text-pale/75">Owner: {COMPANY.proprietor}</p>
            </address>
          </div>

          <div>
            <h2 className="section-label text-accent">Enquiries</h2>
            <ul className="mt-4 space-y-2 text-sm text-pale/85">
              <li>{COMPANY.pricing}</li>
              <li>Maintenance: {COMPANY.maintenanceStates}</li>
              <li className="text-xs text-pale/75">Options vary by model.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 pt-8">
          <p className="text-sm text-pale/80">
            © {new Date().getFullYear()} {COMPANY.name}
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-pale/90">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={activeRoute === item.path ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] items-center underline underline-offset-4 transition-colors",
                      activeRoute === item.path
                        ? "text-accent decoration-accent"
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
            className="group inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold hover:text-accent"
          >
            Top
            <span className="call size-10 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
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
