import { useCallback, useState } from "react";
import { LIFT_USES, type UseId } from "../content";
import { PRODUCTS, visibleSpecs } from "../features/products/data";
import { ProductSpecDialog } from "../features/products/ProductSpecDialog";
import type { Product } from "../features/products/types";
import { MATCHING_LIFT_TYPES } from "../lib/useDetails";
import { routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  use: UseId;
  onChange: (use: UseId) => void;
}

export function Planner({ use, onChange }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  const current = LIFT_USES.find((item) => item.id === use) ?? LIFT_USES[0];
  const types = MATCHING_LIFT_TYPES[current.id];
  const matchingProducts = PRODUCTS.filter((p) => p.categories.includes(current.id));
  const heroPhoto = matchingProducts.find((p) => p.photos.length > 0)?.photos[0];

  return (
    <section
      id="plan"
      data-tone="paper"
      className="bg-paper px-5 pb-20 pt-28 text-ink md:px-12 md:pb-24 md:pt-36"
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Lift options
          </p>
          <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Find a lift for your building
          </h2>
          <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-ink/80 md:text-lg">
            Choose where the lift will be used to see matching systems and available models.
          </p>

          <fieldset className="mt-8">
            <legend className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
              Where will the lift be used?
            </legend>
            <div className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
              {LIFT_USES.map((item) => {
                const count = PRODUCTS.filter((p) => p.categories.includes(item.id)).length;
                const active = use === item.id;
                return (
                  <label key={item.id} className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="lift-use"
                      className="peer sr-only"
                      checked={active}
                      onChange={() => onChange(item.id)}
                    />
                    <span
                      className={cn(
                        "flex min-h-[52px] items-center justify-between gap-4 px-3.5 py-3 text-[0.98rem] font-medium leading-snug transition-colors",
                        "hover:bg-nil/90 peer-checked:bg-ink peer-checked:text-paper",
                        "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-[-3px] peer-focus-visible:outline-drive",
                      )}
                    >
                      <span>{item.name}</span>
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "text-xs tabular-nums",
                            active ? "text-paper/75" : "text-ink/55",
                          )}
                        >
                          {count} {count === 1 ? "model" : "models"}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-3 shrink-0 border-2 border-current transition-colors",
                            active && "border-turn bg-turn",
                          )}
                        />
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="lg:pt-4" aria-live="polite">
          <div className="overflow-hidden rounded-[3px] border-2 border-ink bg-nil/65 shadow-sm">
            {heroPhoto && (
              <div className="border-b border-ink/15 bg-ink/5">
                <img
                  src={heroPhoto.src}
                  alt={current.name}
                  width={heroPhoto.width}
                  height={heroPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            <div className="border-b border-ink/15 px-6 py-6 md:px-8 md:py-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-[0.12em] text-door uppercase">
                  Selected use
                </p>
                <span className="rounded-[2px] bg-ink/10 px-2.5 py-0.5 text-xs font-semibold text-ink/80">
                  {matchingProducts.length} available
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                {current.name}
              </h3>
              <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-relaxed text-ink/85">
                {current.summary}
              </p>
            </div>

            <div className="px-6 py-6 md:px-8 md:py-7">
              <h4 className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                Matching lift types
              </h4>
              <ul className="mt-4 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {types.map((type) => (
                  <li
                    key={type}
                    className="border-t border-ink/15 py-2.5 text-sm font-medium leading-snug"
                  >
                    {type}
                  </li>
                ))}
              </ul>

              {matchingProducts.length > 0 && (
                <div className="mt-8 border-t border-ink/15 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                      Available products ({matchingProducts.length})
                    </h4>
                    <a
                      href={routeHref("/products")}
                      className="text-xs font-semibold text-door underline decoration-door/40 underline-offset-4 hover:text-ink"
                    >
                      View full catalog →
                    </a>
                  </div>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {matchingProducts.map((product) => {
                      const highlights = visibleSpecs(product).slice(0, 2);
                      return (
                        <li
                          key={product.id}
                          className="group flex flex-col rounded-[3px] border border-ink/20 bg-paper p-3.5 transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-md"
                        >
                          {product.photos[0] && (
                            <div className="mb-3 overflow-hidden rounded-[2px] bg-ink/5">
                              <img
                                src={product.photos[0].src}
                                alt={product.photos[0].alt}
                                width={product.photos[0].width}
                                height={product.photos[0].height}
                                loading="lazy"
                                decoding="async"
                                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                            </div>
                          )}
                          <h5 className="font-display text-base leading-tight">
                            {product.name}
                          </h5>
                          {highlights.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {highlights.map((h) => (
                                <span
                                  key={h.label}
                                  className="rounded-[2px] bg-nil px-2 py-0.5 text-[11px] font-medium text-ink/80"
                                >
                                  {h.value}
                                </span>
                              ))}
                            </div>
                          )}
                          {product.description && (
                            <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-ink/75">
                              {product.description}
                            </p>
                          )}
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => setSelectedProduct(product)}
                            className="mt-3 inline-flex min-h-[36px] items-center self-start border-b-2 border-door text-xs font-semibold text-door transition-colors hover:text-ink"
                          >
                            View details &amp; specs →
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
                <p className="max-w-[34ch] text-sm leading-relaxed text-ink/75">
                  Options vary by model. Pricing is by quotation on request.
                </p>
                <a href={routeHref("/contact")} className="doors shrink-0">
                  Request a quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductSpecDialog product={selectedProduct} onClose={closeProduct} />
    </section>
  );
}
