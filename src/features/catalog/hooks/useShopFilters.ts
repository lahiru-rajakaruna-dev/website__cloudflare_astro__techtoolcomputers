import { useEffect, useState } from "react";
import { readFiltersFromUrl, writeFiltersToUrl } from "../utils/filterUrl";
import { EMPTY_FILTERS, FACET_NAMES, type FacetName, type ShopFilters } from "../utils/shopFilters";

/** Filter state that is mirrored in the address bar, so results can be shared */
export function useShopFilters() {
  const [filters, setFilters] = useState(() => readFiltersFromUrl(window.location.search));

  useEffect(() => {
    const queryString = writeFiltersToUrl(filters);
    const address = queryString ? `?${queryString}` : window.location.pathname;
    window.history.replaceState(window.history.state, "", address);
  }, [filters]);

  function updateFilters(changes: Partial<ShopFilters>) {
    setFilters((currentFilters) => ({ ...currentFilters, ...changes }));
  }

  function toggleFacetValue(facetName: FacetName, value: string) {
    const selectedValues = filters[facetName];
    const nextValues = selectedValues.includes(value)
      ? selectedValues.filter((selected) => selected !== value)
      : [...selectedValues, value];

    updateFilters({ [facetName]: nextValues });
  }

  function resetFilters() {
    setFilters(EMPTY_FILTERS);
  }

  const activeFilterCount =
    FACET_NAMES.reduce((total, facetName) => total + filters[facetName].length, 0) +
    Number(Boolean(filters.minimumPrice || filters.maximumPrice)) +
    Number(filters.includeUnavailable);

  return { filters, activeFilterCount, updateFilters, toggleFacetValue, resetFilters };
}
