import { useCallback, useState } from "react";
import { LIFT_USES, SYSTEM_OPTIONS, type LiftUse } from "../content";
import { ProductGrid } from "../features/products/ProductGrid";
import { ProductDetails } from "./ProductDetails";

export function Catalog() {
  const [selected, setSelected] = useState<LiftUse | null>(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  return (
    <section
      id="range"
      data-tone="paper"
      className="min-h-[calc(100svh-10rem)] bg-paper px-5 pb-20 pt-28 text-ink md:px-12 md:pb-28 md:pt-36"
    >
      <div data-reveal className="reveal mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Products
            </p>
            <h2 className="mt-3 max-w-[15ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
              Lifts for every use
            </h2>
          </div>
          <p className="max-w-[44ch] pb-1 text-[0.98rem] text-ink/75">
            Passenger and goods lifts for homes, hotels, hospitals, offices, shops, factories and warehouses. Options vary by model and pricing is by quotation on request.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIFT_USES.map((item) => (
            <li
              key={item.id}
              className="lift-card flex flex-col rounded-[3px] border border-ink/15 border-t-2 border-t-brass bg-white p-6"
            >
              <h3 className="font-display text-xl leading-tight">{item.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">
                {item.summary}
              </p>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected(item)}
                className="mt-6 inline-flex min-h-[44px] items-center self-start border-b-2 border-drive text-sm font-semibold text-drive transition-colors duration-200 hover:text-ink"
              >
                View details
              </button>
            </li>
          ))}
        </ul>

        <ProductGrid />

        <div className="mt-16 border-t border-ink/15 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h3 className="font-display text-2xl leading-tight md:text-3xl">
              Systems and finishes
            </h3>
            <p className="text-sm text-ink/70">Options vary by model.</p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {SYSTEM_OPTIONS.map((option) => (
              <div key={option.name} className="border-t border-brass/70 pt-3">
                <h4 className="text-sm font-semibold">{option.name}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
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
