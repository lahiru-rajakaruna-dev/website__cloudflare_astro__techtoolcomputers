import Icon from "@/components/ui/Icon";

type AddToCartButtonProps = {
  productTitle: string;
  isAvailable: boolean;
  isInCart: boolean;
  isCartFull: boolean;
  onAdd: (pressedButton: HTMLButtonElement) => void;
};

/** Fills the bite of its product card. On narrow phones it shows only the icon. */
export default function AddToCartButton(props: AddToCartButtonProps) {
  const { productTitle, isAvailable, isInCart, isCartFull, onAdd } = props;

  const colorClasses = isInCart
    ? "btn-success disabled:bg-success disabled:text-success-content"
    : "btn-primary";

  return (
    <button
      type="button"
      disabled={!isAvailable || isInCart || isCartFull}
      onClick={(event) => onAdd(event.currentTarget)}
      aria-label={isInCart ? `${productTitle} is in your cart` : `Add ${productTitle} to cart`}
      className={`btn btn-block h-full rounded-xl px-2 ${colorClasses}`}
    >
      {!isAvailable && "Sold"}
      {isAvailable && (
        <>
          <Icon name={isInCart ? "check" : "plus"} />
          <span className="hidden sm:inline">{isInCart ? "Added" : "Add"}</span>
        </>
      )}
    </button>
  );
}
