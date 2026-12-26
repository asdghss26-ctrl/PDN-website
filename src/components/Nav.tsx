import { useEffect, useState } from "react";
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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-page text-ink">
      <a
        href={routeHref("/planner")}
        className="absolute left-4 top-2 z-10 -translate-y-24 rounded-[2px] bg-primary px-4 py-3 text-sm font-semibold text-card focus:translate-y-0"
      >
        Skip to lift options
      </a>

      <div className="flex h-16 items-center justify-between gap-6 px-4 md:h-[72px] md:px-8">
        <a
          href={routeHref("/")}
          aria-label={`${COMPANY.name}, home`}
          className="inline-flex min-h-[44px] items-center"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 font-medium md:flex">
          {NAV.slice(0, 4).map((item) => {
            const active = activeRoute === item.path;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] items-center text-[0.95rem] underline decoration-2 underline-offset-[6px] transition-[text-decoration-color,color]",
                  active
                    ? "text-primary decoration-accent"
                    : "text-ink decoration-transparent hover:decoration-primary",
                )}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={routeHref("/contact")}
            aria-current={activeRoute === "/contact" ? "page" : undefined}
            className={cn(
              "doors px-4",
              activeRoute === "/contact" && "ring-2 ring-primary ring-offset-2 ring-offset-page",
            )}
          >
            Request a quote
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm font-semibold uppercase tracking-wide text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-ink/15 bg-page px-4 pb-6 md:hidden"
        >
          <ul>
            {NAV.map((item) => {
              const active = activeRoute === item.path;
              return (
                <li key={item.href} className="border-b border-ink/15">
                  <a
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[48px] items-center py-2 font-display text-xl",
                      active
                        ? "text-primary underline decoration-2 decoration-accent underline-offset-4"
                        : "text-ink",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-4">
              <p className="text-sm text-ink/80">{COMPANY.location}</p>
            </li>
            <li className="pt-4">
              <a href={routeHref("/contact")} className="doors w-full" onClick={() => setOpen(false)}>
                Request a quote
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
