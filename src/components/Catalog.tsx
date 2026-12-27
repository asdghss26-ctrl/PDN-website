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
      data-tone="paper"
      className="relative z-0 min-h-[calc(100svh-10rem)] bg-paper px-4 pb-12 pt-24 text-ink sm:px-5 md:px-12 md:pb-24 md:pt-28"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-ink/15 pb-5 md:pb-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Products
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.4rem,6vw,2rem)] leading-[1.06] tracking-[-0.015em] md:text-[clamp(1.75rem,3.6vw,3rem)] md:leading-[1.04]">
              Lifts for every building
            </h2>
          </div>

          <div
            className="grid w-full grid-cols-3 gap-1.5 sm:gap-2 md:flex md:w-auto md:flex-wrap"
            role="tablist"
            aria-label="Products view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "catalog"}
              onClick={() => setTab("catalog")}
              className={`min-h-[44px] w-full rounded-full border px-2 text-center text-xs font-semibold tracking-wide transition-colors md:min-h-[40px] md:w-auto md:shrink-0 md:whitespace-nowrap md:px-4 ${
                tab === "catalog"
                  ? "border-drive bg-drive text-white"
                  : "border-ink/20 bg-white text-ink/80 hover:border-ink hover:text-ink"
              }`}
            >
              <span className="md:hidden">All</span>
              <span className="hidden md:inline">All Products ({PRODUCTS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "uses"}
              onClick={() => setTab("uses")}
              className={`min-h-[44px] w-full rounded-full border px-2 text-center text-xs font-semibold tracking-wide transition-colors md:min-h-[40px] md:w-auto md:shrink-0 md:whitespace-nowrap md:px-4 ${
                tab === "uses"
                  ? "border-drive bg-drive text-white"
                  : "border-ink/20 bg-white text-ink/80 hover:border-ink hover:text-ink"
              }`}
            >
              <span className="md:hidden">By use</span>
              <span className="hidden md:inline">By Building Use ({LIFT_USES.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "systems"}
              onClick={() => setTab("systems")}
              className={`min-h-[44px] w-full rounded-full border px-2 text-center text-xs font-semibold tracking-wide transition-colors md:min-h-[40px] md:w-auto md:shrink-0 md:whitespace-nowrap md:px-4 ${
                tab === "systems"
                  ? "border-drive bg-drive text-white"
                  : "border-ink/20 bg-white text-ink/80 hover:border-ink hover:text-ink"
              }`}
            >
              <span className="md:hidden">Finishes</span>
              <span className="hidden md:inline">Systems &amp; Finishes</span>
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
                  className="group flex flex-col rounded-[3px] border border-ink/15 border-t-2 border-t-drive bg-white p-5 transition-colors hover:border-ink"
                >
                  {cover && (
                    <div className="mb-4 overflow-hidden rounded-[3px] bg-nil/50">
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
                  <h3 className="font-display text-xl leading-tight">{item.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/80">
                    {item.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => {
                        setFilter(item.id);
                        setTab("catalog");
                      }}
                      className="inline-flex min-h-[40px] items-center border-b-2 border-drive text-sm font-semibold text-drive transition-colors hover:text-ink"
                    >
                      Browse models →
                    </button>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelected(item)}
                      className="inline-flex min-h-[40px] items-center text-xs font-semibold text-ink/75 underline underline-offset-4 hover:text-ink"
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
          <div className="mt-6 md:mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
              <h3 className="font-display text-2xl leading-tight md:text-3xl">
                Systems and finishes
              </h3>
              <p className="text-sm text-ink/75">Options vary by model.</p>
            </div>
            <div className="mt-5 divide-y divide-ink/15 border-y border-ink/15 md:hidden">
              {SYSTEM_OPTIONS.map((option, idx) => (
                <details key={option.name} open={idx === 0} className="group">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between py-3 font-display text-lg text-ink">
                    <span>{option.name}</span>
                    <span aria-hidden="true" className="text-drive group-open:rotate-180">▾</span>
                  </summary>
                  <p className="pb-4 text-base leading-relaxed text-ink/80">
                    {option.detail}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-8 hidden gap-6 sm:grid-cols-2 md:grid lg:grid-cols-4">
              {SYSTEM_OPTIONS.map((option) => (
                <div
                  key={option.name}
                  className="rounded-[3px] border border-ink/15 border-t-2 border-t-drive bg-white p-5"
                >
                  <h4 className="font-display text-lg">{option.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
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
