import { useCallback, useEffect, useState } from "react";
import { LIFT_USES, SYSTEM_OPTIONS, type LiftUse, type UseId } from "../content";
import { PRODUCTS } from "../features/products/data";
import { ProductGrid } from "../features/products/ProductGrid";
import { ProductDetails } from "./ProductDetails";

interface Props {
  initialFilter?: UseId | "all";
}

type CatalogTab = "catalog" | "uses" | "systems";

export function Catalog({ initialFilter = "all" }: Props) {
  const [selected, setSelected] = useState<LiftUse | null>(null);
  const [tab, setTab] = useState<CatalogTab>("catalog");
  const [filter, setFilter] = useState<UseId | "all">(initialFilter);
  const closeDetails = useCallback(() => setSelected(null), []);

  useEffect(() => {
    setFilter(initialFilter);
    if (initialFilter !== "all") {
      setTab("catalog");
    }
  }, [initialFilter]);

  return (
    <section
      id="range"
      data-tone="night"
      className="min-h-[calc(100svh-10rem)] bg-night px-5 pb-16 pt-24 text-pale md:px-12 md:pb-24 md:pt-28"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-pale/15 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Products
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.04] tracking-[-0.015em]">
              Lifts for every building
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Products view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "catalog"}
              onClick={() => setTab("catalog")}
              className={`min-h-[40px] rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors ${
                tab === "catalog"
                  ? "border-turn bg-turn text-night"
                  : "border-pale/25 text-pale/80 hover:border-pale/60 hover:text-pale"
              }`}
            >
              All Products ({PRODUCTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "uses"}
              onClick={() => setTab("uses")}
              className={`min-h-[40px] rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors ${
                tab === "uses"
                  ? "border-turn bg-turn text-night"
                  : "border-pale/25 text-pale/80 hover:border-pale/60 hover:text-pale"
              }`}
            >
              By Building Use ({LIFT_USES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "systems"}
              onClick={() => setTab("systems")}
              className={`min-h-[40px] rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors ${
                tab === "systems"
                  ? "border-turn bg-turn text-night"
                  : "border-pale/25 text-pale/80 hover:border-pale/60 hover:text-pale"
              }`}
            >
              Systems &amp; Finishes
            </button>
          </div>
        </div>

        {tab === "catalog" && (
          <ProductGrid initialFilter={filter} compactTop />
        )}

        {tab === "uses" && (
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIFT_USES.map((item) => {
              const matching = PRODUCTS.filter((p) => p.categories.includes(item.id));
              const cover = matching.find((p) => p.photos.length > 0)?.photos[0];
              return (
                <li
                  key={item.id}
                  className="group flex flex-col rounded-[3px] border border-pale/20 border-t-2 border-t-turn bg-ink/35 p-5 transition-all hover:-translate-y-0.5 hover:border-turn/60 hover:bg-ink/55"
                >
                  {cover && (
                    <div className="mb-4 overflow-hidden rounded-[3px] bg-night/40">
                      <img
                        src={cover.src}
                        alt={item.name}
                        width={cover.width}
                        height={cover.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl leading-tight">{item.name}</h3>
                    <span className="shrink-0 text-xs tabular-nums text-turn/85">
                      {matching.length} {matching.length === 1 ? "model" : "models"}
                    </span>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pale/85">
                    {item.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => {
                        setFilter(item.id);
                        setTab("catalog");
                      }}
                      className="inline-flex min-h-[40px] items-center border-b-2 border-turn text-sm font-semibold text-turn transition-colors hover:text-pale"
                    >
                      Browse {matching.length} models →
                    </button>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelected(item)}
                      className="inline-flex min-h-[40px] items-center text-xs font-semibold text-pale/75 underline underline-offset-4 hover:text-pale"
                    >
                      Quick summary
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {tab === "systems" && (
          <div className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
              <h3 className="font-display text-2xl leading-tight md:text-3xl">
                Systems and finishes
              </h3>
              <p className="text-sm text-pale/75">Options vary by model.</p>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SYSTEM_OPTIONS.map((option) => (
                <div
                  key={option.name}
                  className="rounded-[3px] border border-pale/20 border-t-2 border-t-turn bg-ink/35 p-5"
                >
                  <h4 className="font-display text-lg">{option.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-pale/80">
                    {option.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProductDetails item={selected} onClose={closeDetails} />
    </section>
  );
}
