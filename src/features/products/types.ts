import type { UseId } from "../../content";

export interface ProductPhoto {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** One field in the two-column specification table, transcribed from the PDN source. */
export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  descriptions?: readonly string[];
  applications?: readonly string[];
  /** A product can appear in more than one category. */
  categories: readonly UseId[];
  photos: readonly ProductPhoto[];
  specs: readonly ProductSpec[];
}
