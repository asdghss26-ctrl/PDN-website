import { COMPANY } from "../content";
import { routeHref, type RoutePath } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  activeRoute: RoutePath;
}

export function MobileBottomNav({ activeRoute }: Props) {
  const itemClass = (active: boolean) =>
    cn(
      "flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 py-1.5 text-[11px] font-medium transition-colors",
      active ? "text-drive font-semibold" : "text-ink/75 hover:text-ink",
    );

  return (
    <nav
      aria-label="Mobile navigation"
      className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-paper/95 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto flex max-w-md items-end justify-around px-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1">
        <a
          href={routeHref("/")}
          aria-current={activeRoute === "/" ? "page" : undefined}
          className={itemClass(activeRoute === "/")}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" strokeLinejoin="round" />
          </svg>
          <span>Home</span>
        </a>

        <a
          href={routeHref("/products")}
          aria-current={activeRoute === "/products" ? "page" : undefined}
          className={itemClass(activeRoute === "/products")}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
          </svg>
          <span>Products</span>
        </a>

        <a
          href={routeHref("/contact")}
          aria-current={activeRoute === "/contact" ? "page" : undefined}
          className="flex min-h-[48px] flex-1 flex-col items-center justify-end pb-1.5 text-[11px] font-semibold text-drive"
        >
          <span
            className={cn(
              "-mt-6 mb-1 grid size-12 place-items-center rounded-full text-white ring-4 ring-paper shadow-md transition-colors",
              activeRoute === "/contact" ? "bg-ink" : "bg-drive",
            )}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3v4M16 3v4M4 10h16M9 14h2M13 14h2M9 17h2" strokeLinecap="round" />
            </svg>
          </span>
          <span>Quote</span>
        </a>

        <a
          href={routeHref("/process")}
          aria-current={activeRoute === "/process" ? "page" : undefined}
          className={itemClass(activeRoute === "/process")}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 12h6M9 16h4" strokeLinecap="round" />
          </svg>
          <span>Services</span>
        </a>

        <a
          href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
          className={itemClass(false)}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" strokeLinejoin="round" />
          </svg>
          <span>Call</span>
        </a>
      </div>
    </nav>
  );
}
