import { EMPTY_FILTERS, FACET_NAMES, type ShopFilters, type SortOrder } from "./shopFilters";

function readSortOrder(value: string | null): SortOrder {
  if (value === "price-ascending" || value === "price-descending") return value;
  return "featured";
}

export function readFiltersFromUrl(queryString: string): ShopFilters {
  const parameters = new URLSearchParams(queryString);

  const filters: ShopFilters = {
    ...EMPTY_FILTERS,
    searchText: parameters.get("search") ?? "",
    minimumPrice: parameters.get("min") ?? "",
    maximumPrice: parameters.get("max") ?? "",
    sortOrder: readSortOrder(parameters.get("sort")),
    includeUnavailable: parameters.get("unavailable") === "1",
  };

  for (const facetName of FACET_NAMES) {
    filters[facetName] = parameters.getAll(facetName);
  }
  return filters;
}

export function writeFiltersToUrl(filters: ShopFilters): string {
  const parameters = new URLSearchParams();

  if (filters.searchText) parameters.set("search", filters.searchText);
  if (filters.minimumPrice) parameters.set("min", filters.minimumPrice);
  if (filters.maximumPrice) parameters.set("max", filters.maximumPrice);
  if (filters.sortOrder !== "featured") parameters.set("sort", filters.sortOrder);
  if (filters.includeUnavailable) parameters.set("unavailable", "1");

  for (const facetName of FACET_NAMES) {
    filters[facetName].forEach((value) => parameters.append(facetName, value));
  }
  return parameters.toString();
}
