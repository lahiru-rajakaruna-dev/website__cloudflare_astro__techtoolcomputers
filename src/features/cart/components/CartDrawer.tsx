import ActionPanel from "@/components/ui/ActionPanel";
import SheetDialog from "@/components/ui/SheetDialog";
import { formatPrice } from "@/features/catalog/utils/formatPrice";
import type { Product } from "@/types/product";
import {
  clearCart,
  removeProductFromCart,
  type CartEntry,
} from "../store/cartStore";
import { buildCartLines } from "../utils/buildCartLines";
import { buildWhatsAppLink } from "../utils/buildWhatsAppLink";
import CartLineItem from "./CartLineItem";

type CartDrawerProps = {
  isOpen: boolean;
  isCatalogReady: boolean;
  entries: CartEntry[];
  products: Product[];
  onClose: () => void;
};

export default function CartDrawer({
  isOpen,
  isCatalogReady,
  entries,
  products,
  onClose,
}: CartDrawerProps) {
  const { lines, unavailableUids, estimatedTotal } = buildCartLines(
    entries,
    products,
  );
  const hasUnavailableItems = isCatalogReady && unavailableUids.length > 0;

  return (
    <SheetDialog title="Your cart" isOpen={isOpen} onClose={onClose}>
      {entries.length === 0 && (
        <p>Your cart is empty. Add items, then send them to us on WhatsApp.</p>
      )}
      {entries.length > 0 && !isCatalogReady && <p>Checking current prices…</p>}

      <ul>
        {lines.map((line) => (
          <CartLineItem key={line.product.uid} line={line} />
        ))}
      </ul>

      {hasUnavailableItems && (
        <div role="alert" className="alert alert-warning">
          <span>{unavailableUids.length} item(s) are no longer available.</span>
          <button
            type="button"
            className="btn"
            onClick={() => unavailableUids.forEach(removeProductFromCart)}
          >
            Remove them
          </button>
        </div>
      )}

      {lines.length > 0 && (
        <ActionPanel
          label="Estimated total"
          value={formatPrice(estimatedTotal)}
          secondaryAction={
            <button
              type="button"
              className="btn btn-block h-full px-1"
              onClick={clearCart}
            >
              Clear cart
            </button>
          }
          primaryAction={
            <a
              target="_blank"
              rel="noopener"
              href={buildWhatsAppLink(
                lines,
                estimatedTotal,
                window.location.origin,
              )}
              className="btn btn-primary btn-block h-full px-1"
            >
              Order on WhatsApp
            </a>
          }
        />
      )}
    </SheetDialog>
  );
}
