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

/** Card grid with equal image frames; products without a photo stay text-only. */
export function ProductGrid({ category }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  const items = category
    ? PRODUCTS.filter((product) => product.categories.includes(category))
    : PRODUCTS;

  if (!items.length) return null;

  return (
    <div className="mt-16">
      <p className="section-label">Products</p>
      <h3 className="section-title mt-2">Product specifications</h3>
      <p className="section-line">Options vary by model.</p>
      <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <li key={product.id} className="card flex flex-col">
            {product.photos[0] && (
              <img
                src={product.photos[0].src}
                alt={product.photos[0].alt}
                className="mb-4 aspect-[4/3] w-full rounded-[3px] border border-ink/10 object-cover"
              />
            )}
            <h4 className="font-display text-lg leading-tight">{product.name}</h4>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80">
              {product.categories.map((id) => CATEGORY_NAMES[id]).join(" / ")}
            </p>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(product)}
              className="text-link mt-4 self-start"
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
