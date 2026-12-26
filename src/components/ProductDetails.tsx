import { useRef } from "react";
import type { LiftUse } from "../content";
import { MATCHING_LIFT_TYPES } from "../lib/useDetails";
import { routeHref } from "../lib/router";
import { useDialog } from "../lib/useDialog";

interface Props {
  item: LiftUse | null;
  onClose: () => void;
}

export function ProductDetails({ item, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useDialog(Boolean(item), onClose, dialog, closeButton);

  if (!item) return null;

  const types = MATCHING_LIFT_TYPES[item.id];

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 sm:p-6"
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
        className="max-h-[85svh] w-full max-w-[44rem] overflow-y-auto border border-ink/20 bg-card text-ink"
      >
        <div className="flex items-start justify-between gap-6 border-b border-ink/15 px-6 py-4 md:px-8">
          <p className="section-label">Product details</p>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -my-2 -mr-2 border border-ink/30 px-3 text-sm font-semibold transition-colors hover:border-primary hover:bg-surface"
          >
            Close
          </button>
        </div>

        <div className="px-6 py-6 md:px-8 md:py-8">
          <h2 id="product-details-title" className="section-title">
            {item.name}
          </h2>
          <p
            id="product-details-summary"
            className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink/85"
          >
            {item.summary}
          </p>

          <h3 className="section-label mt-8">Matching lift types</h3>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {types.map((type) => (
              <li
                key={type}
                className="border-b border-ink/15 py-3 text-sm font-medium"
              >
                {type}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <p className="text-sm leading-relaxed text-ink/80">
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
