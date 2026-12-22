export const FACET_NAMES = ["category", "brand", "condition", "warrantyMonths", "delivery"] as const;

export type FacetName = (typeof FACET_NAMES)[number];

export type SortOrder = "featured" | "price-ascending" | "price-descending";

export type ShopFilters = Record<FacetName, string[]> & {
  searchText: string;
  minimumPrice: string;
  maximumPrice: string;
  sortOrder: SortOrder;
  includeUnavailable: boolean;
};

export const FACET_LABELS: Record<FacetName, string> = {
  category: "Category",
  brand: "Brand",
  condition: "Condition",
  warrantyMonths: "Warranty (months)",
  delivery: "Delivery",
};

export const EMPTY_FILTERS: ShopFilters = {
  searchText: "",
  minimumPrice: "",
  maximumPrice: "",
  sortOrder: "featured",
  includeUnavailable: false,
  category: [],
  brand: [],
  condition: [],
  warrantyMonths: [],
  delivery: [],
};
