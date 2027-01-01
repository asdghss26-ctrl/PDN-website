import { useCallback, useState } from "react";
import { COMPANY, LIFT_USES, SYSTEM_OPTIONS, type UseId } from "../content";
import { PRODUCTS } from "../features/products/data";
import { ProductSpecDialog } from "../features/products/ProductSpecDialog";
import type { Product } from "../features/products/types";
import { MATCHING_LIFT_TYPES } from "../lib/useDetails";
import { navigate, routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  use: UseId;
  onChange: (use: UseId) => void;
  onBrowseCategory: (use: UseId) => void;
}

type PlannerTab = "types" | "compare" | "dimensions" | "systems" | "samples";

const LIFT_COMPARISON = [
  {
    type: "Home & Villa Lift",
    capacity: "4–6 persons (300–450 kg)",
    space: "Compact shaft; no separate machine room on MRL/hydraulic",
    power: "Single-phase or 3-phase",
    useCase: "Bungalows, duplexes & private villas",
  },
  {
    type: "Passenger Lift (MRL)",
    capacity: "6–20 persons (408–1360 kg)",
    space: "Standard shaft without overhead machine room",
    power: "3-phase AC / Gearless traction",
    useCase: "Apartments, offices, hotels & malls",
  },
  {
    type: "Glass / Capsule Lift",
    capacity: "6–13 persons (408–884 kg)",
    space: "Glass-clad or steel-framed panoramic shaft",
    power: "3-phase AC traction or hydraulic",
    useCase: "Showrooms, malls & hotel atriums",
  },
  {
    type: "Hospital Stretcher Lift",
    capacity: "15–26 persons (1020–1768 kg)",
    space: "Deep car & wide doors for stretcher access",
    power: "3-phase AC / Gearless traction",
    useCase: "Hospitals, clinics & care centres",
  },
  {
    type: "Goods / Industrial Lift",
    capacity: "500–3000 kg+",
    space: "Reinforced mild-steel shaft & wide landing doors",
    power: "3-phase hydraulic or heavy-duty traction",
    useCase: "Factories, warehouses & logistics",
  },
  {
    type: "Dumbwaiter",
    capacity: "50–250 kg",
    space: "Compact service hatch / stainless enclosure",
    power: "Single-phase or 3-phase",
    useCase: "Restaurants, hotels, kitchens & labs",
  },
];

function shaftGuidance(widthMm: number, depthMm: number, floors: number): string {
  const area = (widthMm * depthMm) / 1_000_000;
  if (widthMm < 1000 || depthMm < 1000) {
    return "Compact footprint — best suited for a dumbwaiter or compact single-phase home lift.";
  }
  if (widthMm >= 1900 && depthMm >= 2400) {
    return `Large shaft (${area.toFixed(2)} m²) across ${floors} stops — accommodates stretcher/hospital or heavy goods lifts.`;
  }
  if (widthMm >= 1500 && depthMm >= 1500) {
    return `Standard shaft (${area.toFixed(2)} m²) across ${floors} stops — suitable for 6–10 passenger MRL, glass or commercial lifts.`;
  }
  return `Medium residential shaft (${area.toFixed(2)} m²) across ${floors} stops — suitable for 4–6 passenger home or villa lifts.`;
}

export function Planner({ use, onChange, onBrowseCategory }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tab, setTab] = useState<PlannerTab>("types");
  const [projectName, setProjectName] = useState("");
  const [floors, setFloors] = useState(4);
  const [shaftWidth, setShaftWidth] = useState(1600);
  const [shaftDepth, setShaftDepth] = useState(1600);
  const [drivePref, setDrivePref] = useState("AC Traction (MRL)");
  const [doorPref, setDoorPref] = useState("Automatic centre-opening");
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  const current = LIFT_USES.find((item) => item.id === use) ?? LIFT_USES[0];
  const types = MATCHING_LIFT_TYPES[current.id];
  const matchingProducts = PRODUCTS.filter((p) => p.categories.includes(current.id));
  const withPhotos = matchingProducts.filter((p) => p.photos.length > 0);
  const heroPhoto = withPhotos[0]?.photos[0];
  const sampleModels = withPhotos.slice(0, 3);
  const fitNote = shaftGuidance(shaftWidth, shaftDepth, floors);

  return (
    <section
      id="plan"
      data-tone="paper"
      className="min-h-[calc(100svh-10rem)] bg-paper px-4 pb-10 pt-24 text-ink sm:px-5 md:px-12 md:pb-20 md:pt-28"
    >
      {/* Print-only specification sheet for Export PDF */}
      <div className="print-only hidden space-y-6 p-6">
        <div className="border-b-2 border-ink pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-drive">
            {COMPANY.fullName} — Lift Specification Summary
          </p>
          <h1 className="mt-1 font-display text-2xl">
            {projectName.trim() || `${current.name} Specification`}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {COMPANY.city}, Tamil Nadu · {COMPANY.phone} · {COMPANY.email}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 rounded-[3px] border border-sand-border p-4 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase text-muted">Selected Use</dt>
            <dd className="mt-1 font-semibold">{current.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-muted">Floors / Stops</dt>
            <dd className="mt-1 font-semibold">{floors} floors (G + {Math.max(0, floors - 1)})</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-muted">Shaft Dimensions</dt>
            <dd className="mt-1 font-semibold">{shaftWidth} mm × {shaftDepth} mm</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-muted">Drive &amp; Door</dt>
            <dd className="mt-1 font-semibold">{drivePref} · {doorPref}</dd>
          </div>
        </dl>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-drive">
            Shaft Fit Guidance
          </h2>
          <p className="mt-1 text-sm">{fitNote}</p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-drive">
            Suitable Lift Types
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {types.map((t) => (
              <li key={t} className="border-b border-sand-border py-1">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="no-print mx-auto grid max-w-[1500px] gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:items-start">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Lift options
          </p>
          <h2 className="mt-2 max-w-[16ch] font-display text-[clamp(1.4rem,6vw,2rem)] leading-[1.06] tracking-[-0.015em] md:text-[clamp(1.75rem,3.6vw,3rem)] md:leading-[1.04]">
            Plan a lift for your building
          </h2>
          <p className="mt-2.5 max-w-[38ch] text-base leading-relaxed text-muted">
            Select your building type, compare lift options, enter shaft dimensions and export a specification PDF.
          </p>

          <fieldset className="mt-5">
            <legend className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
              Where will the lift be used?
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-sand-border lg:border-y lg:border-sand-border">
              {LIFT_USES.map((item) => {
                const active = use === item.id;
                return (
                  <label key={item.id} className="relative block min-w-0 cursor-pointer">
                    <input
                      type="radio"
                      name="lift-use"
                      className="peer sr-only"
                      checked={active}
                      onChange={() => onChange(item.id)}
                    />
                    <span
                      className={cn(
                        "flex h-full min-h-[48px] items-center justify-between gap-2 rounded-[3px] border border-sand-border bg-card px-2.5 py-2 text-xs font-medium leading-snug transition-colors sm:px-3 sm:text-sm lg:min-h-[46px] lg:rounded-none lg:border-0 lg:bg-transparent lg:gap-4",
                        "hover:bg-nil peer-checked:border-drive peer-checked:bg-drive peer-checked:text-white",
                        "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-[-3px] peer-focus-visible:outline-drive",
                      )}
                    >
                      <span className="min-w-0 break-words">{item.name}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2.5 shrink-0 border-2 border-current transition-colors",
                          active && "border-turn bg-turn",
                        )}
                      />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="min-w-0" aria-live="polite">
          <div className="overflow-hidden rounded-[3px] border border-sand-border bg-card shadow-sm">
            {/* Compact header with side thumbnail + title + summary */}
            <div className="grid gap-5 border-b border-sand-border p-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center md:p-6">
              {heroPhoto && (
                <div className="overflow-hidden rounded-[3px] border border-sand-border bg-nil/40">
                  <img
                    src={heroPhoto.src}
                    alt={current.name}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              )}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                  Selected use
                </p>
                <h3 className="mt-1.5 font-display text-2xl leading-tight">
                  {current.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {current.summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onBrowseCategory(current.id);
                    navigate("/products");
                  }}
                  className="mt-3 inline-flex min-h-[36px] items-center border-b-2 border-drive text-sm font-semibold text-drive transition-colors hover:text-ink"
                >
                  View matching products →
                </button>
              </div>
            </div>

            {/* Inner tabs */}
            <div
              className="flex flex-wrap gap-2 border-b border-sand-border bg-nil/45 px-5 py-3 md:px-6"
              role="tablist"
              aria-label="Lift option details"
            >
              {(
                [
                  { id: "types", label: "Suitable Lift Types" },
                  { id: "compare", label: "Compare Lift Types" },
                  { id: "dimensions", label: "Dimensions & PDF" },
                  { id: "systems", label: "Systems & Finishes" },
                  ...(sampleModels.length > 0
                    ? [{ id: "samples" as const, label: "Sample Models" }]
                    : []),
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "min-h-[44px] rounded-full border px-3.5 text-xs font-semibold transition-colors md:min-h-[36px]",
                    tab === t.id
                      ? "border-drive bg-drive text-white"
                      : "border-sand-border bg-card text-muted hover:border-ink",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 md:p-6">
              {tab === "types" && (
                <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                  {types.map((type) => (
                    <li
                      key={type}
                      className="border-b border-sand-border py-2.5 text-sm font-medium leading-snug"
                    >
                      {type}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "compare" && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="border-b-2 border-sand-border text-[11px] font-semibold uppercase tracking-wider text-drive">
                        <th className="py-2.5 pr-4">Lift Type</th>
                        <th className="py-2.5 pr-4">Capacity</th>
                        <th className="py-2.5 pr-4">Space / Shaft</th>
                        <th className="py-2.5 pr-4">Power</th>
                        <th className="py-2.5">Use Case</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-border">
                      {LIFT_COMPARISON.map((row) => (
                        <tr key={row.type} className="align-top">
                          <td className="py-3 pr-4 font-display text-sm text-ink">
                            {row.type}
                          </td>
                          <td className="py-3 pr-4 text-muted">{row.capacity}</td>
                          <td className="py-3 pr-4 text-muted">{row.space}</td>
                          <td className="py-3 pr-4 text-muted">{row.power}</td>
                          <td className="py-3 text-muted">{row.useCase}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === "dimensions" && (
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <label className="block text-xs font-semibold text-muted">
                      Building / Project Name
                      <input
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="e.g. Anna Nagar Residence"
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Number of Floors (Stops)
                      <input
                        type="number"
                        min={2}
                        max={30}
                        value={floors}
                        onChange={(e) => setFloors(Math.max(2, Number(e.target.value) || 2))}
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Drive Preference
                      <select
                        value={drivePref}
                        onChange={(e) => setDrivePref(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      >
                        <option>AC Traction (MRL)</option>
                        <option>Gearless Traction</option>
                        <option>Hydraulic (Single-Phase / 3-Phase)</option>
                        <option>Geared Traction</option>
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Shaft Width (mm)
                      <input
                        type="number"
                        min={600}
                        max={4000}
                        step={50}
                        value={shaftWidth}
                        onChange={(e) => setShaftWidth(Math.max(600, Number(e.target.value) || 600))}
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Shaft Depth (mm)
                      <input
                        type="number"
                        min={600}
                        max={4000}
                        step={50}
                        value={shaftDepth}
                        onChange={(e) => setShaftDepth(Math.max(600, Number(e.target.value) || 600))}
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Door Style
                      <select
                        value={doorPref}
                        onChange={(e) => setDoorPref(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-[3px] border border-sand-border bg-paper px-3 text-sm font-normal text-ink focus:border-drive focus:outline-none"
                      >
                        <option>Automatic centre-opening</option>
                        <option>Automatic telescopic side-opening</option>
                        <option>Manual swing / collapsible</option>
                      </select>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[3px] border border-sand-border bg-nil/60 p-4">
                    <div className="max-w-[54ch]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-drive">
                        Estimated Shaft Fit
                      </p>
                      <p className="mt-1 text-sm text-muted">{fitNote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[44px] shrink-0 items-center rounded-[3px] border-2 border-drive bg-drive px-4 text-sm font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
                    >
                      Export PDF
                    </button>
                  </div>
                </div>
              )}

              {tab === "systems" && (
                <>
                  <div className="divide-y divide-sand-border border-y border-sand-border md:hidden">
                    {SYSTEM_OPTIONS.map((opt, idx) => (
                      <details key={opt.name} open={idx === 0} className="group">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold text-drive">
                          <span>{opt.name}</span>
                          <span aria-hidden="true" className="text-muted group-open:rotate-180">▾</span>
                        </summary>
                        <p className="pb-3.5 text-base leading-relaxed text-muted">{opt.detail}</p>
                      </details>
                    ))}
                  </div>
                  <div className="hidden gap-3.5 sm:grid-cols-2 md:grid">
                    {SYSTEM_OPTIONS.map((opt) => (
                      <div
                        key={opt.name}
                        className="rounded-[3px] border border-sand-border bg-paper p-3.5"
                      >
                        <p className="text-xs font-semibold text-drive uppercase">{opt.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{opt.detail}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === "samples" && sampleModels.length > 0 && (
                <ul className="grid gap-3 sm:grid-cols-3">
                  {sampleModels.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="group block w-full overflow-hidden rounded-[3px] border border-sand-border bg-paper text-left transition-colors hover:border-ink"
                      >
                        {product.photos[0] && (
                          <img
                            src={product.photos[0].src}
                            alt={product.photos[0].alt}
                            width={product.photos[0].width}
                            height={product.photos[0].height}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                        <span className="block truncate px-2.5 py-2 text-xs font-semibold text-ink">
                          {product.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sand-border pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onBrowseCategory(current.id);
                    navigate("/products");
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-sand-border bg-paper px-4 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  Browse matching products →
                </button>
                <a href={routeHref("/contact")} className="doors shrink-0">
                  Request a quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductSpecDialog product={selectedProduct} onClose={closeProduct} />
    </section>
  );
}
