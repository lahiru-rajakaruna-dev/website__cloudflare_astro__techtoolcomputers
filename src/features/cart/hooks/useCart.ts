import { useSyncExternalStore } from "react";
import { MAXIMUM_CART_LINES } from "@/config/shop";
import { getCartEntries, getServerCartEntries, subscribeToCart } from "../store/cartStore";

export function useCart() {
  const entries = useSyncExternalStore(subscribeToCart, getCartEntries, getServerCartEntries);

  return {
    entries,
    productUids: new Set(entries.map((entry) => entry.productUid)),
    itemCount: entries.reduce((total, entry) => total + entry.quantity, 0),
    isFull: entries.length >= MAXIMUM_CART_LINES,
  };
}
