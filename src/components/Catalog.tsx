import { useCallback, useState } from "react";
import { LIFT_USES, SYSTEM_OPTIONS, type LiftUse, type UseId } from "../content";
import { PRODUCTS } from "../features/products/data";
import { ProductGrid } from "../features/products/ProductGrid";
import { ProductDetails } from "./ProductDetails";

interface Props {
  initialFilter?: UseId | "all";
}

export function Catalog({ initialFilter = "all" }: Props) {
  const [selected, setSelected] = useState<LiftUse | null>(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  return (
    <section
      id="range"
      data-tone="night"
      className="min-h-[calc(100svh-10rem)] bg-night px-5 pb-20 pt-28 text-pale md:px-12 md:pb-28 md:pt-36"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
              Products
            </p>
            <h2 className="mt-3 max-w-[15ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
              Lifts for every use
            </h2>
          </div>
          <p className="max-w-[44ch] pb-1 text-[0.98rem] text-pale/80">
            Passenger and goods lifts for homes, hotels, hospitals, offices, shops, factories and warehouses. Options vary by model and pricing is by quotation on request.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIFT_USES.map((item) => {
            const matching = PRODUCTS.filter((p) => p.categories.includes(item.id));
            const cover = matching.find((p) => p.photos.length > 0)?.photos[0];
            return (
              <li
                key={item.id}
                className="group flex flex-col rounded-[3px] border border-pale/20 border-t-2 border-t-turn bg-ink/35 p-6 transition-all hover:-translate-y-0.5 hover:border-turn/60 hover:bg-ink/55"
              >
                {cover && (
                  <div className="mb-5 overflow-hidden rounded-[3px] bg-night/40">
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
                <p className="mt-3 flex-1 text-sm leading-relaxed text-pale/85">
                  {item.summary}
                </p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelected(item)}
                  className="mt-6 inline-flex min-h-[44px] items-center self-start border-b-2 border-turn text-sm font-semibold text-turn transition-colors hover:text-pale"
                >
                  View details →
                </button>
              </li>
            );
          })}
        </ul>

        <ProductGrid initialFilter={initialFilter} />

        <div className="mt-16 border-t border-pale/20 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h3 className="font-display text-2xl leading-tight md:text-3xl">
              Systems and finishes
            </h3>
            <p className="text-sm text-pale/75">Options vary by model.</p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {SYSTEM_OPTIONS.map((option) => (
              <div key={option.name} className="border-t border-turn/70 pt-3">
                <h4 className="text-sm font-semibold">{option.name}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-pale/75">
                  {option.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProductDetails item={selected} onClose={closeDetails} />
    </section>
  );
}
