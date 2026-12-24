import { useCallback, useState } from "react";
import { LIFT_USES, type UseId } from "../../content";
import { PRODUCTS } from "./data";
import { ProductSpecDialog } from "./ProductSpecDialog";
import type { Product } from "./types";

interface Props {
  /** When set, shows only products listed under this use category. */
  category?: UseId;
}

const CATEGORY_NAMES: Record<UseId, string> = Object.fromEntries(
  LIFT_USES.map((item) => [item.id, item.name]),
) as Record<UseId, string>;

/** Reusable product card grid: 3 columns on desktop, 2 on tablet, 1 on mobile. */
export function ProductGrid({ category }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<UseId | "all">("all");
  const closeDetails = useCallback(() => setSelected(null), []);

  const effectiveCategory = category ?? (activeFilter === "all" ? undefined : activeFilter);
  const items = effectiveCategory
    ? PRODUCTS.filter((product) => product.categories.includes(effectiveCategory))
    : PRODUCTS;

  if (!PRODUCTS.length) return null;

  const usedCategories = LIFT_USES.filter((u) =>
    PRODUCTS.some((p) => p.categories.includes(u.id)),
  );

  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl leading-tight md:text-3xl">
          Products &amp; specifications
        </h3>
        <p className="text-sm text-pale/75">{items.length} models &amp; services</p>
      </div>

      {!category && usedCategories.length > 1 && (
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter products by lift use"
        >
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`min-h-[38px] rounded-[3px] border px-3.5 text-xs font-semibold tracking-wide transition-colors ${
              activeFilter === "all"
                ? "border-turn bg-turn text-night"
                : "border-pale/25 text-pale/80 hover:border-pale/60 hover:text-pale"
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {usedCategories.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setActiveFilter(u.id)}
              className={`min-h-[38px] rounded-[3px] border px-3.5 text-xs font-semibold tracking-wide transition-colors ${
                activeFilter === u.id
                  ? "border-turn bg-turn text-night"
                  : "border-pale/25 text-pale/80 hover:border-pale/60 hover:text-pale"
              }`}
            >
              {u.name}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <li
            key={product.id}
            className="flex flex-col rounded-[3px] border border-pale/20 border-t-2 border-t-turn bg-ink/35 p-5"
          >
            {product.photos[0] && (
              <img
                src={product.photos[0].src}
                alt={product.photos[0].alt}
                width={product.photos[0].width}
                height={product.photos[0].height}
                loading="lazy"
                decoding="async"
                className="mb-5 aspect-[4/3] w-full rounded-[3px] object-cover"
              />
            )}
            <h3 className="font-display text-lg leading-tight">{product.name}</h3>
            <p className="mt-1.5 text-xs font-semibold tracking-wide text-turn/90">
              {product.categories.map((id) => CATEGORY_NAMES[id]).join(" / ")}
            </p>
            {product.description && (
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pale/80">
                {product.description}
              </p>
            )}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(product)}
              className="mt-5 inline-flex min-h-[44px] items-center self-start border-b-2 border-turn text-sm font-semibold text-turn transition-colors hover:text-pale"
            >
              View details
            </button>
          </li>
        ))}
      </ul>

      <ProductSpecDialog product={selected} onClose={closeDetails} />
    </div>
  );
}
