import { useEffect, useState } from "react";
import { COMPANY, NAV } from "../content";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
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
        href="#plan"
        className="absolute left-4 top-3 z-10 -translate-y-20 bg-ink px-4 py-2 text-paper focus:translate-y-0"
      >
        Skip to Lift Planner
      </a>
      <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-[72px] md:px-12">
        <a href="#build" aria-label={`${COMPANY.fullName}, back to the start`} onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 font-medium md:flex">
          {NAV.slice(0, 3).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.95rem] underline decoration-transparent decoration-2 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-current"
            >
              {item.label}
            </a>
          ))}
          <a
            href={COMPANY.phoneLink}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wide text-current opacity-80 hover:opacity-100"
          >
            <span className="size-2 rounded-full bg-drive animate-pulse" />
            {COMPANY.phone}
          </a>
          <a
            href="#contact"
            className="rounded-[3px] border-2 border-current px-4 py-1.5 text-sm font-semibold transition-[background-color] hover:border-turn hover:bg-turn hover:text-ink"
          >
            Get a Quote
          </a>
        </nav>
        <button
          type="button"
          className="-mr-2 px-2 py-2 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="px-5 pb-8 pt-2 md:hidden">
          <ul>
            {NAV.map((item) => (
              <li key={item.href} className="border-t border-pale/20">
                <a
                  href={item.href}
                  className="block py-4 font-display text-2xl"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-t border-pale/20 pt-4">
              <a
                href={COMPANY.phoneLink}
                className="block font-display text-lg text-turn"
              >
                Call: {COMPANY.phone}
              </a>
              <p className="text-xs text-pale/70 mt-1">{COMPANY.address.city}</p>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
