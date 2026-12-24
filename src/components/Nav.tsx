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
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
      style={{
        background: open ? "var(--color-night)" : "var(--bar)",
        color: open ? "var(--color-pale)" : "var(--bar-ink)",
      }}
    >
      <a
        href={routeHref("/planner")}
        className="absolute left-4 top-3 z-10 -translate-y-20 rounded-[2px] bg-ink px-4 py-2 text-sm font-semibold text-paper focus:translate-y-0"
      >
        Skip to planner
      </a>

      <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-[72px] md:px-12">
        <a href={routeHref("/")} aria-label={`${COMPANY.fullName}, home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 font-medium md:flex">
          {NAV.slice(0, 4).map((item) => {
            const active = activeRoute === item.path;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-[0.95rem] underline decoration-2 underline-offset-[6px] transition-[text-decoration-color]",
                  active ? "decoration-turn" : "decoration-transparent hover:decoration-current",
                )}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={COMPANY.phoneLink}
            className="hidden text-sm font-medium tracking-tight tabular-nums opacity-75 transition-opacity hover:opacity-100 lg:inline"
          >
            {COMPANY.phone}
          </a>
          <a
            href={routeHref("/contact")}
            aria-current={activeRoute === "/contact" ? "page" : undefined}
            className={cn(
              "rounded-[3px] border-2 px-4 py-1.5 text-sm font-semibold transition-colors",
              activeRoute === "/contact"
                ? "border-turn bg-turn text-ink"
                : "border-current hover:border-turn hover:bg-turn hover:text-ink",
            )}
          >
            Get a quote
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 px-2 py-2 text-sm font-semibold tracking-wide uppercase md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-pale/15 px-5 pb-8 pt-2 md:hidden">
          <ul>
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-pale/15">
                <a
                  href={item.href}
                  aria-current={activeRoute === item.path ? "page" : undefined}
                  className={cn(
                    "block py-4 font-display text-2xl",
                    activeRoute === item.path && "text-turn",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={COMPANY.phoneLink}
                className="block font-display text-lg tabular-nums text-turn"
              >
                {COMPANY.phone}
              </a>
              <p className="mt-1 text-xs text-pale/65">{COMPANY.address.city}</p>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
