import NotchedPanel from "@/components/ui/NotchedPanel";
import type { NotchOverrides } from "@/components/ui/notched/notchTypes";
import type { Product } from "@/types/product";
import { formatPrice } from "../utils/formatPrice";
import AddToCartButton from "./AddToCartButton";
import ProductImage from "./ProductImage";

type ProductCardProps = {
  product: Product;
  isInCart: boolean;
  isCartFull: boolean;
  onAddToCart: (productUid: string, pressedButton: HTMLButtonElement) => void;
};

/** Size of the bite that holds the Add button, and the row of details beside it */
const ADD_BUTTON_WIDTH_PERCENT = 40;
const ADD_BUTTON_DEPTH_REM = 3.5;

/** Used items also get a bite on the top left that holds their condition label */
const CONDITION_LABEL_WIDTH_PERCENT = 48;
const CONDITION_LABEL_DEPTH_REM = 2.5;

const CARD_BITES: NotchOverrides = {
  bottomRight: { from: 100 - ADD_BUTTON_WIDTH_PERCENT, depth: ADD_BUTTON_DEPTH_REM },
  topLeft: { to: CONDITION_LABEL_WIDTH_PERCENT, depth: CONDITION_LABEL_DEPTH_REM },
};

export default function ProductCard({ product, isInCart, isCartFull, onAddToCart }: ProductCardProps) {
  const isUsed = product.condition === "Used";
  const warrantyText = product.warrantyMonths ? `${product.warrantyMonths} mo warranty` : null;

  const addToCartButton = (
    <AddToCartButton
      productTitle={product.title}
      isAvailable={product.isAvailable}
      isInCart={isInCart}
      isCartFull={isCartFull}
      onAdd={(pressedButton) => onAddToCart(product.uid, pressedButton)}
    />
  );

  const usedLabel = (
    <span className="bg-neutral flex size-full items-center justify-center rounded-xl text-xs font-semibold text-white">
      Used
    </span>
  );

  return (
    <li className="group drop-shadow-soft transition-transform hover:-translate-y-1">
      <NotchedPanel
        variant={isUsed ? "diagonal" : "corner"}
        overrides={CARD_BITES}
        slots={{ bottomRight: addToCartButton, topLeft: isUsed ? usedLabel : undefined }}
        panelClassName="bg-base-100"
        inset={0}
        radius={1.25}
        reserveBiteSpace={false}
      >
        <article className="flex h-full flex-col">
          <a href={`/products/${product.uid}`} className="block">
            <div className="bg-base-200 relative grid aspect-4/3 place-items-center">
              <ProductImage imageUrl={product.imageUrl} category={product.category} />
              {product.condition && !isUsed && (
                <span className="shape-flag bg-neutral absolute bottom-0 left-0 py-1 pr-5 pl-3 text-xs font-semibold text-white">
                  {product.condition}
                </span>
              )}
            </div>

            <div className="space-y-1 px-3 pt-3">
              <h2 className="line-clamp-2 text-sm font-semibold">{product.title}</h2>
              <p className="text-lg font-bold tabular-nums">{formatPrice(product.price)}</p>
            </div>
          </a>

          <p
            className="text-base-content/70 mt-auto flex flex-col justify-center px-3 text-xs"
            style={{ minHeight: `${ADD_BUTTON_DEPTH_REM}rem`, paddingRight: `${ADD_BUTTON_WIDTH_PERCENT}%` }}
          >
            <span>{product.brand}</span>
            <span>{warrantyText}</span>
          </p>
        </article>
      </NotchedPanel>
    </li>
  );
}
