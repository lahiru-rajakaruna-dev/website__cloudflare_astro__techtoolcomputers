import { useMemo, useState } from "react";
import { flyToCart } from "@/animations/flyToCart";
import { CATEGORY_LABELS, PRODUCTS_PER_PAGE } from "@/config/shop";
import { useCart } from "@/features/cart/hooks/useCart";
import { addProductToCart } from "@/features/cart/store/cartStore";
import CatalogToolbar from "@/features/catalog/components/CatalogToolbar";
import CategoryTiles from "@/features/catalog/components/CategoryTiles";
import FilterDrawer from "@/features/catalog/components/FilterDrawer";
import ProductGrid from "@/features/catalog/components/ProductGrid";
import { useProductCatalog } from "@/features/catalog/hooks/useProductCatalog";
import { useShopFilters } from "@/features/catalog/hooks/useShopFilters";
import { filterProducts, listFacetValues } from "@/features/catalog/utils/filterProducts";
import CatalogMessage from "./components/CatalogMessage";
import ResultsBar from "./components/ResultsBar";

/** Categories in the order the shop wants them shown, followed by any others the catalog has */
const KNOWN_CATEGORIES = Object.keys(CATEGORY_LABELS);

/** The shop: category tiles, search, filters and the product grid */
export default function ShopSection() {
  const { products, status, reloadProducts } = useProductCatalog();
  const { filters, activeFilterCount, updateFilters, toggleFacetValue, resetFilters } = useShopFilters();
  const cart = useCart();

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);

  const matchingProducts = useMemo(() => filterProducts(products, filters), [products, filters]);
  const categories = useMemo(() => {
    const otherCategories = listFacetValues(products, "category").filter((name) => !KNOWN_CATEGORIES.includes(name));
    return [...KNOWN_CATEGORIES, ...otherCategories];
  }, [products]);

  const isLoading = status === "loading" || status === "idle";

  function handleAddToCart(productUid: string, pressedButton: HTMLButtonElement) {
    addProductToCart(productUid);
    void flyToCart(pressedButton);
    navigator.vibrate?.(15);
  }

  return (
    <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-20 space-y-4">
      <h2 id="shop-heading" className="font-display text-2xl">
        Shop
      </h2>

      <CategoryTiles
        categories={categories}
        selectedCategories={filters.category}
        onSelect={(category) => updateFilters({ category })}
      />

      <CatalogToolbar
        searchText={filters.searchText}
        activeFilterCount={activeFilterCount}
        onSearchChange={(searchText) => updateFilters({ searchText })}
        onOpenFilters={() => setIsFilterDrawerOpen(true)}
      />

      {status === "failed" ? (
        <CatalogMessage
          message="We couldn't load the products. Check your connection and try again."
          actionLabel="Try again"
          onAction={reloadProducts}
        />
      ) : (
        <>
          <ResultsBar
            isLoading={isLoading}
            resultCount={matchingProducts.length}
            sortOrder={filters.sortOrder}
            onSortChange={(sortOrder) => updateFilters({ sortOrder })}
          />

          <ProductGrid
            products={matchingProducts.slice(0, visibleCount)}
            isLoading={isLoading}
            cartProductUids={cart.productUids}
            isCartFull={cart.isFull}
            hasMore={matchingProducts.length > visibleCount}
            onLoadMore={() => setVisibleCount((count) => count + PRODUCTS_PER_PAGE)}
            onAddToCart={handleAddToCart}
          />

          {status === "ready" && matchingProducts.length === 0 && (
            <CatalogMessage message="No items match these filters." actionLabel="Clear filters" onAction={resetFilters} />
          )}
        </>
      )}

      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        products={products}
        filters={filters}
        resultCount={matchingProducts.length}
        onClose={() => setIsFilterDrawerOpen(false)}
        onChange={updateFilters}
        onToggle={toggleFacetValue}
        onReset={resetFilters}
      />
    </section>
  );
}
