import { useEffect, useRef, useState } from "react";
import { routeHref } from "../../lib/router";
import { useDialog } from "../../lib/useDialog";
import { visibleSpecs } from "./data";
import type { Product } from "./types";

interface Props {
  product: Product | null;
  onClose: () => void;
}

/** Same-page product details: interactive photo gallery, full description, key attributes, applications, and quote CTA. */
export function ProductSpecDialog({ product, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useDialog(Boolean(product), onClose, dialog, closeButton);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [product?.id]);

  if (!product) return null;

  const specs = visibleSpecs(product);
  const paragraphs =
    product.descriptions && product.descriptions.length > 0
      ? product.descriptions
      : product.description
        ? [product.description]
        : [];
  const activePhoto = product.photos[activePhotoIndex] ?? product.photos[0];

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
        className="max-h-[90svh] w-full max-w-[54rem] overflow-y-auto border-2 border-ink bg-paper text-ink"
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

          {activePhoto && (
            <div className="mt-6">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-[3px] border border-ink/15 object-cover"
              />
              {product.photos.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`overflow-hidden rounded-[3px] border-2 transition-colors ${
                        idx === activePhotoIndex
                          ? "border-ink"
                          : "border-ink/20 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="h-16 w-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {paragraphs.length > 0 && (
            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Product Description
              </h3>
              <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-ink/85">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}

          {specs.length > 0 && (
            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Key Attributes &amp; Specifications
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
            </div>
          )}

          {product.applications && product.applications.length > 0 && (
            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Applications
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="rounded-[3px] border border-ink/20 bg-nil/70 px-3 py-1.5 text-xs font-medium text-ink/85"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <p className="text-sm leading-relaxed text-ink/75">
              Pricing is by quotation on request. Please confirm specifications when requesting a quote.
            </p>
            <a href={routeHref("/contact")} className="doors shrink-0" onClick={onClose}>
              Request for Quotation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
