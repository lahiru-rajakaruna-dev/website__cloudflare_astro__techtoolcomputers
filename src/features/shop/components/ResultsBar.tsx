import type { SortOrder } from "@/features/catalog/utils/shopFilters";

type ResultsBarProps = {
  isLoading: boolean;
  resultCount: number;
  sortOrder: SortOrder;
  onSortChange: (sortOrder: SortOrder) => void;
};

export default function ResultsBar({ isLoading, resultCount, sortOrder, onSortChange }: ResultsBarProps) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <p role="status" className="text-base-content/70 text-sm">
        {isLoading ? "Loading products…" : `${resultCount} items`}
      </p>

      <select
        className="select select-ghost w-auto"
        aria-label="Sort"
        value={sortOrder}
        onChange={(event) => onSortChange(event.target.value as SortOrder)}
      >
        <option value="featured">Featured</option>
        <option value="price-ascending">Price: low to high</option>
        <option value="price-descending">Price: high to low</option>
      </select>
    </div>
  );
}
