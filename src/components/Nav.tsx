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
          className="-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm font-semibold tracking-wide uppercase md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-sand-border bg-card px-5 pb-8 pt-2 text-ink md:hidden">
          <ul>
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-sand-border">
                <a
                  href={item.href}
                  aria-current={activeRoute === item.path ? "page" : undefined}
                  className={cn(
                    "flex min-h-[44px] items-center py-3 font-display text-2xl",
                    activeRoute === item.path && "text-drive",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <p className="text-sm text-muted">{COMPANY.location}</p>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
