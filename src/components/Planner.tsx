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

type PlannerTab = "types" | "systems" | "samples";

export function Planner({ use, onChange, onBrowseCategory }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tab, setTab] = useState<PlannerTab>("types");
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
      className="min-h-[calc(100svh-10rem)] bg-paper px-5 pb-14 pt-24 text-ink md:px-12 md:pb-20 md:pt-28"
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,7.4fr)] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Lift options configurator
          </p>
          <h2 className="mt-2 max-w-[16ch] font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.03] tracking-[-0.015em]">
            Plan a lift for your building
          </h2>
          <p className="mt-2.5 max-w-[38ch] text-sm leading-relaxed text-ink/80 md:text-base">
            Select your building type to view suitable lift types, systems, and sample models in one view.
          </p>

          <fieldset className="mt-5">
            <legend className="text-xs font-semibold tracking-[0.12em] text-ink/70 uppercase">
              Where will the lift be used?
            </legend>
            <div className="mt-2.5 divide-y divide-ink/15 border-y border-ink/15">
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
                        "flex min-h-[46px] items-center justify-between gap-4 px-3 py-2 text-sm font-medium leading-snug transition-colors",
                        "hover:bg-nil/90 peer-checked:bg-ink peer-checked:text-paper",
                        "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-[-3px] peer-focus-visible:outline-drive",
                      )}
                    >
                      <span>{item.name}</span>
                      <span className="flex items-center gap-2.5">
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
                            "size-2.5 shrink-0 border-2 border-current transition-colors",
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

        <div aria-live="polite">
          <div className="overflow-hidden rounded-[3px] border-2 border-ink bg-nil/65 shadow-sm">
            {/* Compact header with side thumbnail + title + summary */}
            <div className="grid gap-5 border-b border-ink/15 p-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center md:p-6">
              {heroPhoto && (
                <div className="overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
                  <img
                    src={heroPhoto.src}
                    alt={current.name}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              )}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-[0.12em] text-door uppercase">
                    Selected use
                  </p>
                  <span className="rounded-[2px] bg-ink/10 px-2.5 py-0.5 text-xs font-semibold text-ink/80">
                    {current.layout === "back" ? "Rear/Standard Shaft" : "Side-Counterweight Shaft"}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl leading-tight">
                  {current.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {current.summary}
                </p>
              </div>
            </div>

            {/* Inner tabs: zero scrolling inside the configurator */}
            <div
              className="flex flex-wrap gap-2 border-b border-ink/15 bg-paper/60 px-5 py-3 md:px-6"
              role="tablist"
              aria-label="Lift option details"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "types"}
                onClick={() => setTab("types")}
                className={cn(
                  "min-h-[36px] rounded-full border px-3.5 text-xs font-semibold transition-colors",
                  tab === "types"
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 bg-paper text-ink/80 hover:border-ink",
                )}
              >
                Suitable Lift Types ({types.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "systems"}
                onClick={() => setTab("systems")}
                className={cn(
                  "min-h-[36px] rounded-full border px-3.5 text-xs font-semibold transition-colors",
                  tab === "systems"
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 bg-paper text-ink/80 hover:border-ink",
                )}
              >
                Systems &amp; Finishes
              </button>
              {sampleModels.length > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "samples"}
                  onClick={() => setTab("samples")}
                  className={cn(
                    "min-h-[36px] rounded-full border px-3.5 text-xs font-semibold transition-colors",
                    tab === "samples"
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 bg-paper text-ink/80 hover:border-ink",
                  )}
                >
                  Sample Models ({sampleModels.length})
                </button>
              )}
            </div>

            <div className="p-5 md:p-6">
              {tab === "types" && (
                <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                  {types.map((type) => (
                    <li
                      key={type}
                      className="border-b border-ink/15 py-2.5 text-sm font-medium leading-snug"
                    >
                      {type}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "systems" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {SYSTEM_OPTIONS.map((opt) => (
                    <div
                      key={opt.name}
                      className="rounded-[3px] border border-ink/15 bg-paper/85 p-3.5"
                    >
                      <p className="text-xs font-semibold text-door uppercase">{opt.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink/80">{opt.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "samples" && sampleModels.length > 0 && (
                <ul className="grid gap-3 sm:grid-cols-3">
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
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onBrowseCategory(current.id);
                    navigate("/products");
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-ink px-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Browse {matchingProducts.length} matching products →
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
