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
  const closeDetails = useCallback(() => setSelected(null), []);

  const items = category
    ? PRODUCTS.filter((product) => product.categories.includes(category))
    : PRODUCTS;

  if (!items.length) return null;

  return (
    <div className="mt-16">
      <h3 className="font-display text-2xl leading-tight md:text-3xl">
        Product specifications
      </h3>
      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <li
            key={product.id}
            className="lift-card flex flex-col rounded-[3px] border border-ink/15 border-t-2 border-t-brass bg-white p-5"
          >
            {product.photos[0] && (
              <img
                src={product.photos[0].src}
                alt={product.photos[0].alt}
                className="mb-5 aspect-[4/3] w-full rounded-[3px] object-cover"
              />
            )}
            <h3 className="font-display text-lg leading-tight">{product.name}</h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-ink/70">
              {product.categories.map((id) => CATEGORY_NAMES[id]).join(" / ")}
            </p>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(product)}
              className="mt-5 inline-flex min-h-[44px] items-center self-start border-b-2 border-drive text-sm font-semibold text-drive transition-colors duration-200 hover:text-ink"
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
