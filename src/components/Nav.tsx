import { useEffect, useState, type CSSProperties } from "react";
import { COMPANY, NAV } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { cn } from "../utils/cn";
import { Logo } from "./Logo";

export function Nav({ activeRoute }: { activeRoute: RoutePath }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [activeRoute]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] border-b border-sand-border bg-paper text-ink shadow-[0_1px_0_rgba(29,26,21,0.06)] transition-colors duration-300"
      style={
        open
          ? { background: "var(--color-card)", color: "var(--color-ink)" }
          : undefined
      }
    >
      <a
        href={routeHref("/planner")}
        className="absolute left-4 top-2 z-10 inline-flex min-h-[44px] -translate-y-20 items-center rounded-[2px] bg-ink px-4 text-sm font-semibold text-paper focus:translate-y-0"
      >
        Skip to lift options
      </a>

      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-5 md:h-[72px] md:gap-6 md:px-12">
        <a
          href={routeHref("/")}
          aria-label={`${COMPANY.name}, home`}
          onClick={() => setOpen(false)}
          className="inline-flex min-h-[44px] items-center"
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 font-medium md:flex">
          {NAV.slice(0, -1).map((item) => {
            const active = activeRoute === item.path;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[0.95rem] underline decoration-2 underline-offset-[6px] transition-[text-decoration-color]",
                  active ? "decoration-drive text-drive" : "decoration-transparent hover:decoration-current",
                )}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={routeHref("/contact")}
            aria-current={activeRoute === "/contact" ? "page" : undefined}
            className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-drive bg-drive px-4 text-sm font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
          >
            Request a quote
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-2 text-xs font-semibold tracking-wider uppercase md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true" className="flex w-4 flex-col gap-1">
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-transform duration-200",
                open && "translate-y-1.5 rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-transform duration-200",
                open && "-translate-y-1.5 -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="about-panel-in flex min-h-[calc(100svh-4rem)] flex-col justify-between border-t border-sand-border bg-card px-5 pb-24 pt-4 text-ink md:hidden"
        >
          <ul className="divide-y divide-sand-border">
            {NAV.map((item, idx) => {
              const active = activeRoute === item.path;
              return (
                <li
                  key={item.href}
                  style={{ "--i": idx } as CSSProperties}
                  className="about-stagger-in"
                >
                  <a
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[52px] items-center justify-between py-3 font-display text-xl transition-colors",
                      active ? "text-drive" : "text-ink hover:text-drive",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-muted">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span aria-hidden="true" className="text-base text-drive">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 space-y-3 border-t border-sand-border pt-5">
            <a
              href={routeHref("/contact")}
              onClick={() => setOpen(false)}
              className="doors w-full"
            >
              Request a quote
            </a>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{COMPANY.location}</span>
              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                className="font-semibold text-drive underline underline-offset-4"
              >
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
