import Icon from "@/components/ui/Icon";
import { CATEGORY_LABELS } from "@/config/shop";

type CategoryTilesProps = {
  categories: string[];
  selectedCategories: string[];
  onSelect: (categories: string[]) => void;
};

/** One tile per category. The chosen one turns dark. */
export default function CategoryTiles({ categories, selectedCategories, onSelect }: CategoryTilesProps) {
  const tiles = [
    { key: "all", label: "Everything", iconName: "shop", value: [] as string[] },
    ...categories.map((category) => ({
      key: category,
      label: CATEGORY_LABELS[category] ?? category,
      iconName: category,
      value: [category],
    })),
  ];

  return (
    <div role="group" aria-label="Shop by category" className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
      {tiles.map((tile) => {
        const isSelected =
          tile.value.length === 0 ? selectedCategories.length === 0 : selectedCategories.includes(tile.key);

        const colorClasses = isSelected
          ? "bg-ink text-white"
          : "bg-base-100 shadow-tile hover:-translate-y-0.5 hover:shadow-lift";

        return (
          <button
            key={tile.key}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(tile.value)}
            className={`rounded-tile relative flex h-24 flex-col justify-between p-3 text-left transition duration-200 active:scale-[0.97] ${colorClasses}`}
          >
            <Icon name={tile.iconName} className="size-6" />
            <span className="text-sm leading-tight font-semibold">{tile.label}</span>
            {isSelected && <span aria-hidden="true" className="bg-primary absolute top-3 right-3 size-2.5 rounded-full" />}
          </button>
        );
      })}
    </div>
  );
}
