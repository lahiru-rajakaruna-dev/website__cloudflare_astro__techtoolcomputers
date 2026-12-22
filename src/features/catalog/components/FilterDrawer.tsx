import ActionPanel from "@/components/ui/ActionPanel";
import SheetDialog from "@/components/ui/SheetDialog";
import { CATEGORY_LABELS } from "@/config/shop";
import type { Product } from "@/types/product";
import { listFacetValues } from "../utils/filterProducts";
import { FACET_LABELS, FACET_NAMES, type FacetName, type ShopFilters } from "../utils/shopFilters";

type FilterDrawerProps = {
  isOpen: boolean;
  products: Product[];
  filters: ShopFilters;
  resultCount: number;
  onClose: () => void;
  onChange: (changes: Partial<ShopFilters>) => void;
  onToggle: (facetName: FacetName, value: string) => void;
  onReset: () => void;
};

const PRICE_FIELDS = [
  { filterName: "minimumPrice", label: "Minimum price", placeholder: "Min" },
  { filterName: "maximumPrice", label: "Maximum price", placeholder: "Max" },
] as const;

export default function FilterDrawer(props: FilterDrawerProps) {
  const { isOpen, products, filters, resultCount, onClose, onChange, onToggle, onReset } = props;

  return (
    <SheetDialog title="Filters" isOpen={isOpen} onClose={onClose}>
      <fieldset className="fieldset">
        <legend className="fieldset-legend text-sm">Price (Rs.)</legend>
        <div className="flex gap-2">
          {PRICE_FIELDS.map((field) => (
            <input
              key={field.filterName}
              type="number"
              min={0}
              inputMode="numeric"
              className="input w-full"
              aria-label={field.label}
              placeholder={field.placeholder}
              value={filters[field.filterName]}
              onChange={(event) => onChange({ [field.filterName]: event.target.value })}
            />
          ))}
        </div>
      </fieldset>

      {FACET_NAMES.map((facetName) => {
        const values = listFacetValues(products, facetName);
        if (values.length === 0) return null;

        return (
          <fieldset key={facetName} className="fieldset">
            <legend className="fieldset-legend text-sm">{FACET_LABELS[facetName]}</legend>
            <div className="flex flex-wrap gap-2">
              {values.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filters[facetName].includes(value)}
                  onClick={() => onToggle(facetName, value)}
                  className="btn aria-pressed:btn-neutral"
                >
                  {facetName === "category" ? (CATEGORY_LABELS[value] ?? value) : value}
                </button>
              ))}
            </div>
          </fieldset>
        );
      })}

      <label className="label min-h-11">
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={filters.includeUnavailable}
          onChange={(event) => onChange({ includeUnavailable: event.target.checked })}
        />
        Include sold and out-of-stock items
      </label>

      <ActionPanel
        label="Matching products"
        value={`${resultCount} items`}
        secondaryAction={
          <button type="button" className="btn btn-block h-full px-1" onClick={onReset}>
            Clear all
          </button>
        }
        primaryAction={
          <button type="button" className="btn btn-primary btn-block h-full px-1" onClick={onClose}>
            Show results
          </button>
        }
      />
    </SheetDialog>
  );
}
