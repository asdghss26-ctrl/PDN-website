import { useRef } from "react";
import type { LiftUse } from "../content";
import { PRODUCTS } from "../features/products/data";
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
  const samplePhotos = PRODUCTS.filter((p) => p.categories.includes(item.id))
    .flatMap((p) => p.photos)
    .slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-night/80 p-4 sm:p-6"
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
        className="max-h-[85svh] w-full max-w-[44rem] overflow-y-auto border-2 border-sand-border bg-card text-ink"
      >
        <div className="flex items-start justify-between gap-6 border-b border-sand-border px-6 py-5 md:px-8">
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
            className="mt-3 max-w-[58ch] text-[0.98rem] leading-relaxed text-muted"
          >
            {item.summary}
          </p>

          {samplePhotos.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3">
              {samplePhotos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-[3px] object-cover"
                />
              ))}
            </div>
          )}

          <h3 className="mt-7 text-xs font-semibold tracking-[0.12em] text-muted uppercase">
            Matching lift types
          </h3>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {types.map((type) => (
              <li key={type} className="border-t border-sand-border py-2.5 text-sm font-medium">
                {type}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-sand-border pt-6">
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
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
