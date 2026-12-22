import { MAXIMUM_CART_LINES } from "@/config/shop";

export type CartEntry = {
  productUid: string;
  quantity: number;
};

const STORAGE_KEY = "techtool-cart";
const subscribers = new Set<() => void>();

function loadSavedEntries(): CartEntry[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((entry) => entry?.productUid && entry.quantity > 0);
  } catch {
    return [];
  }
}

let entries: CartEntry[] = typeof window === "undefined" ? [] : loadSavedEntries();

function saveEntries(nextEntries: CartEntry[]) {
  entries = nextEntries;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
  } catch {
    // Storage can be blocked (private mode); the cart still works for this visit
  }
  subscribers.forEach((notify) => notify());
}

export function subscribeToCart(notify: () => void) {
  subscribers.add(notify);
  return () => {
    subscribers.delete(notify);
  };
}

export const getCartEntries = () => entries;

const NO_ENTRIES: CartEntry[] = [];

/** What the server renders: an empty cart, because the cart lives in the visitor's browser */
export const getServerCartEntries = () => NO_ENTRIES;

export function addProductToCart(productUid: string) {
  const isAlreadyInCart = entries.some((entry) => entry.productUid === productUid);
  if (isAlreadyInCart || entries.length >= MAXIMUM_CART_LINES) return;

  saveEntries([...entries, { productUid, quantity: 1 }]);
}

export function removeProductFromCart(productUid: string) {
  saveEntries(entries.filter((entry) => entry.productUid !== productUid));
}

export function setProductQuantity(productUid: string, quantity: number) {
  if (quantity < 1) {
    removeProductFromCart(productUid);
    return;
  }
  saveEntries(entries.map((entry) => (entry.productUid === productUid ? { ...entry, quantity } : entry)));
}

export function clearCart() {
  saveEntries([]);
}
