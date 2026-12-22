import Icon from "@/components/ui/Icon";

type CatalogToolbarProps = {
  searchText: string;
  activeFilterCount: number;
  onSearchChange: (searchText: string) => void;
  onOpenFilters: () => void;
};

export default function CatalogToolbar(props: CatalogToolbarProps) {
  const { searchText, activeFilterCount, onSearchChange, onOpenFilters } = props;

  return (
    <div className="bg-base-100 shadow-tile rounded-tile sticky top-[4.5rem] z-20 flex gap-2 p-2">
      <label className="input input-lg bg-base-200 min-w-0 flex-1 border-transparent">
        <Icon name="search" />
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <button type="button" className="btn btn-lg bg-base-200 rounded-xl border-0 text-base" onClick={onOpenFilters}>
        <Icon name="filters" />
        Filters
        {activeFilterCount > 0 && <span className="badge badge-primary">{activeFilterCount}</span>}
      </button>
    </div>
  );
}
