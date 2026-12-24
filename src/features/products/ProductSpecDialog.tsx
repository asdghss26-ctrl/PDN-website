import { useEffect, useRef, useState } from "react";
import { routeHref } from "../../lib/router";
import { useDialog } from "../../lib/useDialog";
import { visibleSpecs } from "./data";
import type { Product } from "./types";

interface Props {
  product: Product | null;
  onClose: () => void;
}

/**
 * Same-page product details: two-column layout with interactive photo gallery + description
 * on the left, and key attributes, applications, and quote CTA on the right.
 */
export function ProductSpecDialog({ product, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useDialog(Boolean(product), onClose, dialog, closeButton);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [product?.id]);

  const photoCount = product?.photos.length ?? 0;

  useEffect(() => {
    if (!product || photoCount <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActivePhotoIndex((i) => (i + 1) % photoCount);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((i) => (i - 1 + photoCount) % photoCount);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, photoCount]);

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
        className="max-h-[92svh] w-full max-w-[66rem] overflow-y-auto border-2 border-ink bg-paper text-ink shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-6 border-b border-ink/15 bg-paper/95 px-5 py-4 backdrop-blur-sm md:px-8 md:py-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
              Product details
            </p>
            <h2
              id="product-spec-title"
              className="mt-0.5 font-display text-xl leading-tight md:text-2xl"
            >
              {product.name}
            </h2>
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] shrink-0 border-2 border-ink px-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            Close
          </button>
        </div>

        <div className="grid gap-8 px-5 py-6 md:px-8 md:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
          {/* Left column: Photo gallery + Product Description */}
          <div>
            {activePhoto && (
              <div>
                <div className="relative overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {photoCount > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((i) => (i - 1 + photoCount) % photoCount)
                        }
                        aria-label="Previous photo"
                        className="absolute left-2.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-night/75 text-pale transition-colors hover:bg-night"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivePhotoIndex((i) => (i + 1) % photoCount)}
                        aria-label="Next photo"
                        className="absolute right-2.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-night/75 text-pale transition-colors hover:bg-night"
                      >
                        ›
                      </button>
                      <span className="absolute bottom-2.5 right-2.5 rounded-[2px] bg-night/75 px-2 py-0.5 text-xs font-medium tabular-nums text-pale">
                        {activePhotoIndex + 1} / {photoCount}
                      </span>
                    </>
                  )}
                </div>

                {photoCount > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`View image ${idx + 1} of ${product.name}`}
                        aria-pressed={idx === activePhotoIndex}
                        className={`overflow-hidden rounded-[3px] border-2 transition-all ${
                          idx === activePhotoIndex
                            ? "border-ink ring-1 ring-ink"
                            : "border-ink/20 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-18 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {paragraphs.length > 0 && (
              <div className={activePhoto ? "mt-7" : ""}>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                  Product Description
                </h3>
                <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-ink/85">
                  {paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Key Attributes + Applications + Quote CTA */}
          <div className="rounded-[3px] border border-ink/15 bg-nil/45 p-5 md:p-6">
            {specs.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                  Key Attributes &amp; Specifications
                </h3>
                <dl className="mt-3 border-t border-ink/20">
                  {specs.map(({ label, value }) => (
                    <div
                      key={label}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-ink/15 py-2.5 text-sm"
                    >
                      <dt className="min-w-0 font-medium text-ink/75 break-words">{label}</dt>
                      <dd className="min-w-0 font-semibold break-words text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.applications && product.applications.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                  Applications
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="rounded-[3px] border border-ink/20 bg-paper px-3 py-1 text-xs font-medium text-ink/85"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5">
              <p className="text-xs leading-relaxed text-ink/75">
                Pricing is by quotation on request.
              </p>
              <a href={routeHref("/contact")} className="doors w-full justify-center text-center sm:w-auto" onClick={onClose}>
                Request for Quotation →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
