import type { Product } from "@/types/product";
import type { CartEntry } from "../store/cartStore";

export type CartLine = {
  product: Product;
  quantity: number;
};

/**
 * Joins saved cart entries with the live catalog, so prices are always current.
 * Sold or removed products are reported separately and never sent.
 */
export function buildCartLines(entries: CartEntry[], products: Product[]) {
  const productsByUid = new Map(products.map((product) => [product.uid, product]));
  const lines: CartLine[] = [];
  const unavailableUids: string[] = [];

  for (const { productUid, quantity } of entries) {
    const product = productsByUid.get(productUid);

    if (!product?.isAvailable) {
      unavailableUids.push(productUid);
      continue;
    }
    // A used item is a single physical unit
    lines.push({ product, quantity: product.condition === "Used" ? 1 : quantity });
  }

  const estimatedTotal = lines.reduce(
    (total, line) => total + (line.product.price ?? 0) * line.quantity,
    0,
  );

  return { lines, unavailableUids, estimatedTotal };
}
