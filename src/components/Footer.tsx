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
            <a href={routeHref("/")} aria-label={`${COMPANY.fullName}, home`} className="inline-block">
              <Logo />
            </a>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-pale/75">
              {COMPANY.fullName}. Manufacturers and installers of passenger, villa, hospital bed and industrial goods lifts since 2016.
            </p>
            <p className="mt-3 font-mono text-xs text-pale/55">GSTIN {COMPANY.gstin}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Works &amp; office
            </h2>
            <address className="mt-3 space-y-1 text-sm leading-relaxed not-italic text-pale/75">
              <p>{COMPANY.address.line1}</p>
              <p>{COMPANY.address.line2}</p>
              <p>{COMPANY.address.city}</p>
              <p className="pt-2 text-xs text-pale/60">
                <strong className="font-semibold text-pale/80">{COMPANY.branch.label}:</strong>{" "}
                {COMPANY.branch.line1}, {COMPANY.branch.city}
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Contact
            </h2>
            <ul className="mt-3 space-y-2 text-sm tabular-nums text-pale/75">
              <li>
                <a href={COMPANY.phoneLink} className="font-semibold text-pale underline underline-offset-4 hover:text-turn">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY.altPhoneLink} className="hover:text-turn">
                  {COMPANY.altPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4 hover:text-turn">
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-turn underline underline-offset-4"
                >
                  {COMPANY.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 pt-8">
          <p className="text-sm text-pale/60">
            © {new Date().getFullYear()} {COMPANY.fullName}
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-pale/85">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={activeRoute === item.path ? "page" : undefined}
                    className={cn(
                      "underline underline-offset-4 transition-colors",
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
            className="group flex items-center gap-3 text-sm font-semibold hover:text-turn"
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
