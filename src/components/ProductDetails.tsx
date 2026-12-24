import { useEffect, useRef } from "react";
import type { LiftUse } from "../content";
import { MATCHING_LIFT_TYPES } from "../lib/useDetails";
import { routeHref } from "../lib/router";

interface Props {
  item: LiftUse | null;
  onClose: () => void;
}

export function ProductDetails({ item, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog.current) return;
      const focusable = dialog.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const types = MATCHING_LIFT_TYPES[item.id];

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-night/80 p-4 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        aria-describedby="product-details-summary"
        className="max-h-[85svh] w-full max-w-[44rem] overflow-y-auto border-2 border-ink bg-paper text-ink"
      >
        <div className="flex items-start justify-between gap-6 border-b border-ink/15 px-6 py-5 md:px-8">
          <p className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
            Product details
          </p>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -my-2 -mr-2 border-2 border-ink px-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            Close
          </button>
        </div>

        <div className="px-6 py-6 md:px-8 md:py-8">
          <h2
            id="product-details-title"
            className="font-display text-2xl leading-tight md:text-3xl"
          >
            {item.name}
          </h2>
          <p
            id="product-details-summary"
            className="mt-3 max-w-[58ch] text-[0.98rem] leading-relaxed text-ink/85"
          >
            {item.summary}
          </p>

          <h3 className="mt-7 text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
            Matching lift types
          </h3>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {types.map((type) => (
              <li key={type} className="border-t border-ink/15 py-2.5 text-sm font-medium">
                {type}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <p className="max-w-[34ch] text-sm leading-relaxed text-ink/75">
              Options vary by model. Pricing is by quotation on request.
            </p>
            <a href={routeHref("/contact")} className="doors shrink-0" onClick={onClose}>
              Request a quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
