import { formatPrice } from "@/features/catalog/utils/formatPrice";
import { removeProductFromCart, setProductQuantity } from "../store/cartStore";
import type { CartLine } from "../utils/buildCartLines";

const STEP_BUTTON_CLASSES = "btn btn-square text-xl";

export default function CartLineItem({ line }: { line: CartLine }) {
  const { product, quantity } = line;
  const linePrice = product.price === null ? null : product.price * quantity;

  return (
    <li className="space-y-2 border-b border-gray-200 py-3">
      <div className="flex justify-between gap-3">
        <span>{product.title}</span>
        <strong className="whitespace-nowrap">{formatPrice(linePrice)}</strong>
      </div>

      <div className="flex items-center gap-2">
        {product.condition !== "Used" && (
          <>
            <button
              type="button"
              className={STEP_BUTTON_CLASSES}
              aria-label={`One less ${product.title}`}
              onClick={() => setProductQuantity(product.uid, quantity - 1)}
            >
              −
            </button>
            <output className="min-w-8 text-center">{quantity}</output>
            <button
              type="button"
              className={STEP_BUTTON_CLASSES}
              aria-label={`One more ${product.title}`}
              onClick={() => setProductQuantity(product.uid, quantity + 1)}
            >
              +
            </button>
          </>
        )}
        <button
          type="button"
          className="btn btn-link text-base-content ml-auto"
          onClick={() => removeProductFromCart(product.uid)}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
