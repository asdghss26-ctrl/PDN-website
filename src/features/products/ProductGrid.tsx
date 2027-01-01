import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LIFT_USES, type UseId } from "../../content";
import { useDialog } from "../../lib/useDialog";
import { PRODUCTS, visibleSpecs } from "./data";
import { ProductSpecDialog } from "./ProductSpecDialog";
import type { Product } from "./types";

interface Props {
  /** When set, shows only products listed under this use category. */
  category?: UseId;
  /** Optional controlled initial/external filter from Lift Options. */
  initialFilter?: UseId | "all";
  /** Removes extra top margin/border when rendered directly at the top of Products. */
  compactTop?: boolean;
}

const DESKTOP_PAGE_SIZE = 12;
const MOBILE_PAGE_SIZE = 6;

const getInitialPageSize = () =>
  typeof window !== "undefined" && window.innerWidth < 768
    ? MOBILE_PAGE_SIZE
    : DESKTOP_PAGE_SIZE;

const CATEGORY_NAMES: Record<UseId, string> = Object.fromEntries(
  LIFT_USES.map((item) => [item.id, item.name]),
) as Record<UseId, string>;

/** Reusable product card grid: 3 columns on desktop, 2 on tablet, 1 on mobile. */
export function ProductGrid({ category, initialFilter = "all", compactTop = false }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<UseId | "all">(initialFilter);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(getInitialPageSize);
  const [filterOpen, setFilterOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);
  const closeDetails = useCallback(() => setSelected(null), []);
  const closeFilter = useCallback(() => setFilterOpen(false), []);

  useDialog(filterOpen, closeFilter, sheetRef, sheetCloseRef);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    setVisibleCount(getInitialPageSize());
  }, [activeFilter, query, category]);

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
  const visibleItems = items.slice(0, visibleCount);
  const remaining = items.length - visibleItems.length;
  const activeFilterLabel =
    activeFilter === "all"
      ? `All (${PRODUCTS.length})`
      : `${CATEGORY_NAMES[activeFilter]} (${PRODUCTS.filter((p) => p.categories.includes(activeFilter)).length})`;

  return (
    <div className={compactTop ? "mt-6" : "mt-16 border-t border-sand-border pt-12"}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {!compactTop && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Full catalog
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
              Products &amp; specifications
            </h3>
          </div>
        )}
        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          {!category && (
            <label className="relative block w-full min-w-0 sm:w-80">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lifts, finishes, uses..."
                className="min-h-[44px] w-full rounded-[3px] border border-sand-border bg-card px-3.5 text-sm text-ink placeholder:text-muted focus:border-drive focus-visible:outline-3 focus-visible:outline-drive"
              />
            </label>
          )}
          <p className="text-sm tabular-nums text-muted">
            Showing {visibleItems.length} of {items.length} models
          </p>
        </div>
      </div>

      {!category && usedCategories.length > 1 && (
        <>
          <div className="mt-4 md:hidden">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={filterOpen}
              aria-controls="product-filter-sheet"
              onClick={() => setFilterOpen(true)}
              className="inline-flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[3px] border border-sand-border bg-card px-4 text-sm font-semibold text-ink"
            >
              <span className="min-w-0 truncate">
                <span className="text-muted">Filter: </span>
                {activeFilterLabel}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-4 shrink-0 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div
            className="mt-5 hidden flex-nowrap items-center gap-2 overflow-x-auto pb-2 md:flex"
            role="group"
            aria-label="Filter products by lift use"
          >
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors md:min-h-[38px] ${
                activeFilter === "all"
                  ? "border-drive bg-drive text-white"
                  : "border-sand-border bg-card text-muted hover:border-ink hover:text-ink"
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
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors md:min-h-[38px] ${
                    activeFilter === u.id
                      ? "border-drive bg-drive text-white"
                      : "border-sand-border bg-card text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {u.name} ({count})
                </button>
              );
            })}
          </div>

          {filterOpen && (
            <div className="fixed inset-0 z-[70] md:hidden">
              <button
                type="button"
                aria-label="Close filter"
                tabIndex={-1}
                className="absolute inset-0 bg-night/55"
                onClick={closeFilter}
              />
              <div
                ref={sheetRef}
                id="product-filter-sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-filter-title"
                className="absolute inset-x-0 bottom-0 flex max-h-[min(78svh,42rem)] flex-col rounded-t-[10px] border-t border-sand-border bg-paper pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl"
              >
                <div className="flex items-center justify-between gap-4 border-b border-sand-border px-4 py-3">
                  <div>
                    <p id="product-filter-title" className="text-sm font-semibold text-ink">
                      Filter products
                    </p>
                    <p className="mt-0.5 text-xs text-muted">Choose a category</p>
                  </div>
                  <button
                    ref={sheetCloseRef}
                    type="button"
                    onClick={closeFilter}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[3px] border border-sand-border px-3 text-sm font-semibold text-ink hover:border-ink"
                  >
                    Close
                  </button>
                </div>
                <div className="overflow-y-auto overscroll-contain px-2 py-2">
                  <ul role="listbox" aria-label="Product categories">
                    <li>
                      <button
                        type="button"
                        role="option"
                        aria-selected={activeFilter === "all"}
                        onClick={() => {
                          setActiveFilter("all");
                          closeFilter();
                        }}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-[3px] px-3 py-2 text-left text-sm transition-colors ${
                          activeFilter === "all"
                            ? "bg-drive/10 font-semibold text-drive"
                            : "text-ink hover:bg-ink/[0.04]"
                        }`}
                      >
                        <span>All</span>
                        <span className="tabular-nums text-muted">{PRODUCTS.length}</span>
                      </button>
                    </li>
                    {usedCategories.map((u) => {
                      const count = PRODUCTS.filter((p) => p.categories.includes(u.id)).length;
                      const selected = activeFilter === u.id;
                      return (
                        <li key={u.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setActiveFilter(u.id);
                              closeFilter();
                            }}
                            className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-[3px] px-3 py-2 text-left text-sm transition-colors ${
                              selected
                                ? "bg-drive/10 font-semibold text-drive"
                                : "text-ink hover:bg-ink/[0.04]"
                            }`}
                          >
                            <span>{u.name}</span>
                            <span className="tabular-nums text-muted">{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {items.length === 0 ? (
        <div className="mt-10 rounded-[3px] border border-sand-border bg-card p-8 text-center">
          <p className="text-base text-muted">
            No products matched your search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveFilter("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-drive bg-drive px-5 text-sm font-semibold text-white hover:border-ink hover:bg-ink"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:mt-8 lg:grid-cols-3">
            {visibleItems.map((product) => {
              const highlights = visibleSpecs(product)
                .filter((s) => s.value.length <= 28)
                .slice(0, 2);
              return (
                <li
                  key={product.id}
                  className="group flex flex-col rounded-[3px] border border-sand-border border-t-2 border-t-drive bg-card p-2.5 transition-colors hover:border-ink sm:p-5"
                >
                  {product.photos[0] && (
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`View ${product.name} photos and specifications`}
                      className="mb-2.5 block w-full overflow-hidden rounded-[3px] bg-nil/40 text-left sm:mb-5"
                    >
                      <img
                        src={product.photos[0].src}
                        alt={product.photos[0].alt}
                        width={product.photos[0].width}
                        height={product.photos[0].height}
                        loading="lazy"
                        decoding="async"
                        className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-auto sm:aspect-[4/3]"
                      />
                    </button>
                  )}
                  <h3 className="line-clamp-2 font-display text-sm leading-tight text-ink sm:text-lg">
                    {product.name}
                  </h3>
                  <p className="mt-1 hidden text-xs font-semibold tracking-wide text-drive sm:block">
                    {product.categories.map((id) => CATEGORY_NAMES[id]).join(" / ")}
                  </p>
                  {highlights.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 sm:gap-1.5">
                      {highlights.slice(0, 1).map((h) => (
                        <span
                          key={h.label}
                          className="rounded-[2px] bg-nil px-2 py-0.5 text-[10px] font-medium text-muted sm:px-2.5 sm:text-[11px]"
                        >
                          {h.value}
                        </span>
                      ))}
                      {highlights[1] && (
                        <span className="hidden rounded-[2px] bg-nil px-2.5 py-0.5 text-[11px] font-medium text-muted sm:inline-block">
                          {highlights[1].value}
                        </span>
                      )}
                    </div>
                  )}
                  {product.description && (
                    <p className="mt-2.5 hidden flex-1 text-sm leading-relaxed text-muted sm:line-clamp-3 sm:block">
                      {product.description}
                    </p>
                  )}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelected(product)}
                    className="mt-auto inline-flex min-h-[44px] items-center self-start border-b-2 border-drive pt-2 text-xs font-semibold text-drive transition-colors hover:text-ink sm:mt-5 sm:pt-0 sm:text-sm"
                  >
                    View details →
                  </button>
                </li>
              );
            })}
          </ul>

          {remaining > 0 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + getInitialPageSize())}
                className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-drive bg-drive px-6 text-sm font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
              >
                Load more ({remaining} remaining)
              </button>
            </div>
          )}
        </>
      )}

      <ProductSpecDialog product={selected} onClose={closeDetails} />
    </div>
  );
}
