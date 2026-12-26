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
      className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-spec-title"
        className="max-h-[90svh] w-full max-w-[52rem] overflow-y-auto border border-ink/20 bg-card text-ink"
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
          <h2 id="product-spec-title" className="section-title">
            {product.name}
          </h2>

          {product.photos.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {product.photos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full rounded-[3px] border border-ink/10 object-cover"
                />
              ))}
            </div>
          )}

          {specs.length > 0 && (
            <div className="mt-8">
              <h3 className="section-label">Specifications</h3>
              <table className="spec-table mt-4">
                <thead>
                  <tr>
                    <th scope="col">Specification</th>
                    <th scope="col">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map(({ label, value }) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                Please confirm specifications when requesting a quote.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <p className="text-sm leading-relaxed text-ink/80">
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
