import { useState } from "react";
import CartDrawer from "@/features/cart/components/CartDrawer";
import { useCart } from "@/features/cart/hooks/useCart";
import { useProductCatalog } from "@/features/catalog/hooks/useProductCatalog";
import MobileTabBar from "./MobileTabBar";
import SiteHeader from "./SiteHeader";

type SiteChromeProps = {
  /** Path of the page being shown, used to mark its link as current */
  currentPath: string;
};

/**
 * Everything that stays the same on every page and is not part of its content:
 * the top bar, the mobile tab bar and the cart drawer. The layout loads it once.
 */
export default function SiteChrome({ currentPath }: SiteChromeProps) {
  const cart = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Current prices are only needed once the cart has something in it or is opened
  const needsPrices = isCartOpen || cart.entries.length > 0;
  const { products, status } = useProductCatalog({ enabled: needsPrices });

  const openCart = () => setIsCartOpen(true);

  return (
    <>
      <SiteHeader currentPath={currentPath} cartItemCount={cart.itemCount} onOpenCart={openCart} />
      <MobileTabBar currentPath={currentPath} cartItemCount={cart.itemCount} onOpenCart={openCart} />
      <CartDrawer
        isOpen={isCartOpen}
        isCatalogReady={status === "ready"}
        entries={cart.entries}
        products={products}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}
