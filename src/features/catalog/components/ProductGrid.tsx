import { Fragment } from "react";
import BentoTile, { TileArrow } from "@/components/ui/bento/BentoTile";
import { ASK_US_WHATSAPP_MESSAGE } from "@/config/shop";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  isLoading: boolean;
  cartProductUids: Set<string>;
  isCartFull: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onAddToCart: (productUid: string, pressedButton: HTMLButtonElement) => void;
};

const GRID_CLASSES = "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4";

/**
 * The "ask us" tile goes after this many products. Six fills whole rows on phones (2 columns),
 * tablets (3) and desktops (4), so the tile never leaves a gap.
 */
const ASK_TILE_POSITION = 6;

/** Shown among the products, for visitors who cannot find what they want */
function AskUsTile() {
  return (
    <li className="col-span-2">
      <BentoTile
        tone="red"
        href={buildWhatsAppChatLink(ASK_US_WHATSAPP_MESSAGE)}
        opensInNewTab
        className="h-full min-h-40 justify-end"
      >
        <TileArrow />
        <span className="font-display block text-2xl leading-tight text-balance">Cannot find it? Ask us.</span>
        <span className="mt-1 block max-w-[34ch] text-white/80">
          Tell us the part or the laptop you need and we will look for it.
        </span>
      </BentoTile>
    </li>
  );
}
const SKELETON_COUNT = 8;

export default function ProductGrid(props: ProductGridProps) {
  const { products, isLoading, cartProductUids, isCartFull, hasMore, onLoadMore, onAddToCart } = props;

  if (isLoading) {
    return (
      <ul className={GRID_CLASSES} aria-hidden="true">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className="skeleton h-72" />
        ))}
      </ul>
    );
  }

  return (
    <>
      <ul className={GRID_CLASSES}>
        {products.map((product, position) => (
          <Fragment key={product.uid}>
            {position === ASK_TILE_POSITION && <AskUsTile />}
            <ProductCard
              product={product}
              isInCart={cartProductUids.has(product.uid)}
              isCartFull={isCartFull}
              onAddToCart={onAddToCart}
            />
          </Fragment>
        ))}
        {products.length > 0 && products.length <= ASK_TILE_POSITION && <AskUsTile />}
      </ul>

      {hasMore && (
        <button type="button" onClick={onLoadMore} className="btn btn-block mt-5">
          Load more
        </button>
      )}
    </>
  );
}
