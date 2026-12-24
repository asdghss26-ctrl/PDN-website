import { useCallback, useEffect, useMemo, useState } from "react";
import { LIFT_USES, type UseId } from "../../content";
import { PRODUCTS, visibleSpecs } from "./data";
import { ProductSpecDialog } from "./ProductSpecDialog";
import type { Product } from "./types";

interface Props {
  /** When set, shows only products listed under this use category. */
  category?: UseId;
  /** Optional controlled initial/external filter from Lift Options. */
  initialFilter?: UseId | "all";
}

const CATEGORY_NAMES: Record<UseId, string> = Object.fromEntries(
  LIFT_USES.map((item) => [item.id, item.name]),
) as Record<UseId, string>;

/** Reusable product card grid: 3 columns on desktop, 2 on tablet, 1 on mobile. */
export function ProductGrid({ category, initialFilter = "all" }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<UseId | "all">(initialFilter);
  const [query, setQuery] = useState("");
  const closeDetails = useCallback(() => setSelected(null), []);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  const effectiveCategory = category ?? (activeFilter === "all" ? undefined : activeFilter);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (effectiveCategory && !product.categories.includes(effectiveCategory)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.name,
        product.description ?? "",
        ...(product.applications ?? []),
        ...product.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [effectiveCategory, query]);

  if (!PRODUCTS.length) return null;

  const usedCategories = LIFT_USES.filter((u) =>
    PRODUCTS.some((p) => p.categories.includes(u.id)),
  );

  return (
    <div className="mt-16 border-t border-pale/15 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
            Full catalog
          </p>
          <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
            Products &amp; specifications
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {!category && (
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lifts, finishes, uses..."
                className="min-h-[42px] w-full min-w-[240px] rounded-[3px] border border-pale/25 bg-ink/50 px-3.5 text-sm text-pale placeholder:text-pale/50 focus:border-turn focus:outline-none sm:w-72"
              />
            </label>
          )}
          <p className="text-sm tabular-nums text-pale/75">
            {items.length} of {PRODUCTS.length} models
          </p>
        </div>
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
          {usedCategories.map((u) => {
            const count = PRODUCTS.filter((p) => p.categories.includes(u.id)).length;
            return (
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
                {u.name} ({count})
              </button>
            );
          })}
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-10 rounded-[3px] border border-pale/20 bg-ink/35 p-8 text-center">
          <p className="text-base text-pale/85">
            No products matched your search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveFilter("all");
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-[3px] border border-turn px-4 text-sm font-semibold text-turn hover:bg-turn hover:text-night"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => {
            const highlights = visibleSpecs(product).slice(0, 2);
            return (
              <li
                key={product.id}
                className="group flex flex-col rounded-[3px] border border-pale/20 border-t-2 border-t-turn bg-ink/35 p-5 transition-all hover:-translate-y-0.5 hover:border-turn/60 hover:bg-ink/55"
              >
                {product.photos[0] && (
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    aria-label={`View ${product.name} photos and specifications`}
                    className="mb-5 block w-full overflow-hidden rounded-[3px] bg-night/40 text-left"
                  >
                    <img
                      src={product.photos[0].src}
                      alt={product.photos[0].alt}
                      width={product.photos[0].width}
                      height={product.photos[0].height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}
                <h3 className="font-display text-lg leading-tight">{product.name}</h3>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-turn/90">
                  {product.categories.map((id) => CATEGORY_NAMES[id]).join(" / ")}
                </p>
                {highlights.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {highlights.map((h) => (
                      <span
                        key={h.label}
                        className="rounded-[2px] border border-pale/15 bg-night/40 px-2 py-0.5 text-[11px] text-pale/80"
                      >
                        {h.label}: {h.value}
                      </span>
                    ))}
                  </div>
                )}
                {product.description && (
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-pale/80">
                    {product.description}
                  </p>
                )}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelected(product)}
                  className="mt-5 inline-flex min-h-[44px] items-center self-start border-b-2 border-turn text-sm font-semibold text-turn transition-colors hover:text-pale"
                >
                  View details &amp; specs →
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <ProductSpecDialog product={selected} onClose={closeDetails} />
    </div>
  );
}
