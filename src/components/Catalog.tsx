import { useCallback, useState } from "react";
import { LIFT_USES, SYSTEM_OPTIONS, type LiftUse } from "../content";
import { routeHref } from "../lib/router";
import { ProductGrid } from "../features/products/ProductGrid";
import { ProductDetails } from "./ProductDetails";
import { SectionHeading } from "./SectionHeading";

export function Catalog() {
  const [selected, setSelected] = useState<LiftUse | null>(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  return (
    <section
      id="range"
      className="bg-page pb-16 pt-24 md:pb-24 md:pt-28"
    >
      <div className="container-page">
        <SectionHeading
          label="Products"
          title="Lifts for every use"
          line="Passenger and goods lifts for homes, hotels, hospitals, offices, shops, factories and warehouses. Options vary by model and pricing is by quotation on request."
          action={
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
          }
        />

        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LIFT_USES.map((item) => (
            <li key={item.id} className="card flex flex-col">
              <h3 className="font-display text-lg leading-tight">{item.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">
                {item.summary}
              </p>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected(item)}
                className="text-link mt-6 self-start"
              >
                View details
              </button>
            </li>
          ))}
        </ul>

        <ProductGrid />

        <div className="mt-16 border-t border-ink/15 pt-8">
          <h3 className="section-title">Systems and finishes</h3>
          <p className="section-line">Options vary by model.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SYSTEM_OPTIONS.map((option) => (
              <div key={option.name} className="border-t-2 border-primary pt-4">
                <h4 className="text-sm font-semibold">{option.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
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
