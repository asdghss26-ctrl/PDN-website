import { useRef } from "react";
import { routeHref } from "../../lib/router";
import { useDialog } from "../../lib/useDialog";
import { visibleSpecs } from "./data";
import type { Product } from "./types";

interface Props {
  product: Product | null;
  onClose: () => void;
}

/** Same-page product details: approved photos, a two-column specification table and a quote CTA. */
export function ProductSpecDialog({ product, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useDialog(Boolean(product), onClose, dialog, closeButton);

  if (!product) return null;

  const specs = visibleSpecs(product);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-night/80 p-3 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-spec-title"
        className="max-h-[90svh] w-full max-w-[52rem] overflow-y-auto border-2 border-ink bg-paper text-ink"
      >
        <div className="flex items-start justify-between gap-6 border-b border-ink/15 px-5 py-4 md:px-8 md:py-5">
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

        <div className="px-5 py-6 md:px-8 md:py-8">
          <h2
            id="product-spec-title"
            className="font-display text-2xl leading-tight md:text-3xl"
          >
            {product.name}
          </h2>

          {product.description && (
            <p className="mt-3 max-w-[60ch] text-[0.98rem] leading-relaxed text-ink/85">
              {product.description}
            </p>
          )}

          {product.photos.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {product.photos.map((photo) => (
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

          {specs.length > 0 && (
            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Specifications
              </h3>
              <dl className="mt-3 border-t border-ink/20">
                {specs.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-ink/15 py-2.5 text-sm"
                  >
                    <dt className="min-w-0 font-semibold break-words">{label}</dt>
                    <dd className="min-w-0 break-words text-ink/85">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                Please confirm specifications when requesting a quote.
              </p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <p className="text-sm leading-relaxed text-ink/75">
              Pricing is by quotation on request.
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
