import { useCallback, useState } from "react";
import { LIFT_USES, SYSTEM_OPTIONS, type UseId } from "../content";
import { PRODUCTS } from "../features/products/data";
import { ProductSpecDialog } from "../features/products/ProductSpecDialog";
import type { Product } from "../features/products/types";
import { MATCHING_LIFT_TYPES } from "../lib/useDetails";
import { navigate, routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  use: UseId;
  onChange: (use: UseId) => void;
  onBrowseCategory: (use: UseId) => void;
}

export function Planner({ use, onChange, onBrowseCategory }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  const current = LIFT_USES.find((item) => item.id === use) ?? LIFT_USES[0];
  const types = MATCHING_LIFT_TYPES[current.id];
  const matchingProducts = PRODUCTS.filter((p) => p.categories.includes(current.id));
  const withPhotos = matchingProducts.filter((p) => p.photos.length > 0);
  const heroPhoto = withPhotos[0]?.photos[0];
  const sampleModels = withPhotos.slice(0, 3);

  return (
    <section
      id="plan"
      data-tone="paper"
      className="bg-paper px-5 pb-20 pt-28 text-ink md:px-12 md:pb-24 md:pt-36"
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Lift options configurator
          </p>
          <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Plan a lift for your building
          </h2>
          <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-ink/80 md:text-lg">
            Select your building type to see lift configurations, drive systems, and available models.
          </p>

          <fieldset className="mt-8">
            <legend className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
              1. Where will the lift be used?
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
                            active ? "text-paper/75" : "text-ink/70",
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
                  2. Recommended configuration
                </p>
                <span className="rounded-[2px] bg-ink/10 px-2.5 py-0.5 text-xs font-semibold text-ink/80">
                  {current.layout === "back" ? "Rear/Through or Standard Shaft" : "Side-Counterweight Shaft"}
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
                Suitable lift types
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

              <div className="mt-8 border-t border-ink/15 pt-6">
                <h4 className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                  3. Available systems &amp; finishes
                </h4>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {SYSTEM_OPTIONS.map((opt) => (
                    <div
                      key={opt.name}
                      className="rounded-[3px] border border-ink/15 bg-paper/80 p-3.5"
                    >
                      <p className="text-xs font-semibold text-door uppercase">{opt.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink/80">{opt.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {sampleModels.length > 0 && (
                <div className="mt-8 border-t border-ink/15 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
                      Models shown ({sampleModels.length} of {matchingProducts.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        onBrowseCategory(current.id);
                        navigate("/products");
                      }}
                      className="inline-flex min-h-[44px] items-center text-xs font-semibold text-door underline decoration-door/40 underline-offset-4 hover:text-ink"
                    >
                      Browse all {matchingProducts.length} in Products
                    </button>
                  </div>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                    {sampleModels.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="group block w-full overflow-hidden rounded-[3px] border border-ink/20 bg-paper text-left transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-sm"
                        >
                          {product.photos[0] && (
                            <img
                              src={product.photos[0].src}
                              alt={product.photos[0].alt}
                              width={product.photos[0].width}
                              height={product.photos[0].height}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          )}
                          <span className="block truncate px-2.5 py-2 text-xs font-semibold text-ink">
                            {product.name}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onBrowseCategory(current.id);
                    navigate("/products");
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-ink px-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Browse {matchingProducts.length} matching products
                </button>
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
