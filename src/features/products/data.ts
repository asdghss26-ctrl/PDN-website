import type { Product, ProductSpec } from "./types";

/**
 * Full product specifications belong here, transcribed from docs/old-products.txt.
 * That source file is not present in the repository, so PRODUCTS stays empty until
 * PDN's verified values are available. Nothing here is inferred or estimated.
 */
export const PRODUCTS: Product[] = [];

/** Fields that must never appear in a specification table. */
const FORBIDDEN_SPEC_LABELS = [
  /price|cost/i,
  /warranty/i,
  /delivery/i,
  /production capacity/i,
  /item code/i,
  /model (code|number|no)/i,
  /packaging/i,
  /volt/i,
  /safety/i,
  /johnson|kone/i,
];

/**
 * Fields with conflicting values across PDN's records. Hidden until PDN confirms
 * the correct figure for the named product.
 */
export const CONFLICTING_FIELDS: Record<string, readonly RegExp[]> = {
  "Stainless Steel Automatic Passenger Elevator": [
    /load capacity/i,
    /persons?/i,
    /door type/i,
    /door style/i,
  ],
  "Glass Home Lift": [
    /capacity|persons?/i,
    /application/i,
    /door operation/i,
    /door style/i,
  ],
  "Villa Passenger Elevator": [
    /capacity|persons?/i,
    /drive type/i,
    /machine type/i,
    /maximum rise/i,
  ],
  "Hydraulic Passenger Elevator": [/capacity/i],
  "4 Passenger Lift": [/door type/i, /door style/i],
  "Mall Passenger Elevator": [/maximum height/i],
  "MRL Passenger Elevator": [/capacity|load|persons?|speed|floor/i],
  "Automatic Wooden Finish Door Elevator": [/material/i],
  "Hospital Passenger Elevator": [/load|persons?|speed/i],
};

/** Returns only non-blank, publishable fields for the named product. */
export function visibleSpecs(product: Product): ProductSpec[] {
  const hidden = CONFLICTING_FIELDS[product.name] ?? [];
  return product.specs.filter(({ label, value }) => {
    if (!value.trim() || !label.trim()) return false;
    if (FORBIDDEN_SPEC_LABELS.some((pattern) => pattern.test(label))) return false;
    return !hidden.some((pattern) => pattern.test(label));
  });
}
