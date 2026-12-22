import type { Product } from "@/types/product";
import { FACET_NAMES, type FacetName, type ShopFilters } from "./shopFilters";

function matchesSearch(product: Product, searchText: string): boolean {
  const searchableText = `${product.title} ${product.brand ?? ""} ${product.category ?? ""}`.toLowerCase();
  const searchWords = searchText.toLowerCase().split(/\s+/).filter(Boolean);
  return searchWords.every((word) => searchableText.includes(word));
}

function matchesPriceRange(product: Product, { minimumPrice, maximumPrice }: ShopFilters): boolean {
  if (!minimumPrice && !maximumPrice) return true;
  if (product.price === null) return false;
  if (minimumPrice && product.price < Number(minimumPrice)) return false;
  if (maximumPrice && product.price > Number(maximumPrice)) return false;
  return true;
}

function matchesFacets(product: Product, filters: ShopFilters): boolean {
  return FACET_NAMES.every((facetName) => {
    const selectedValues = filters[facetName];
    return selectedValues.length === 0 || selectedValues.includes(String(product[facetName]));
  });
}

/** Products without a price always go last */
function sortByPrice(products: Product[], direction: 1 | -1): Product[] {
  return [...products].sort((first, second) => {
    if (first.price === null) return 1;
    if (second.price === null) return -1;
    return (first.price - second.price) * direction;
  });
}

export function filterProducts(products: Product[], filters: ShopFilters): Product[] {
  const matches = products.filter(
    (product) =>
      (filters.includeUnavailable || product.isAvailable) &&
      matchesSearch(product, filters.searchText) &&
      matchesPriceRange(product, filters) &&
      matchesFacets(product, filters),
  );

  if (filters.sortOrder === "featured") return matches;
  return sortByPrice(matches, filters.sortOrder === "price-ascending" ? 1 : -1);
}

export function listFacetValues(products: Product[], facetName: FacetName): string[] {
  const values = products
    .map((product) => product[facetName])
    .filter((value) => value !== null)
    .map(String);

  return [...new Set(values)].sort((first, second) => first.localeCompare(second, "en", { numeric: true }));
}
