import CountBadge from "@/components/ui/CountBadge";
import Icon from "@/components/ui/Icon";
import { HEADER_LINKS, SHOP_NAME } from "@/config/shop";
import logo from "@/assets/logo.png";

type SiteHeaderProps = {
  /** Path of the page being shown, used to mark its link as current */
  currentPath: string;
  cartItemCount: number;
  onOpenCart: () => void;
};

export default function SiteHeader({
  currentPath,
  cartItemCount,
  onOpenCart,
}: SiteHeaderProps) {
  return (
    <header className="bg-base-100 sticky top-0 z-30 h-16 shadow-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-6 px-4">
        <a
          href="/"
          className="font-display mr-auto flex items-center gap-2.5 text-lg"
        >
          <img
            src={logo.src}
            alt="techtool computers anuradhapura logo"
            width={100}
            height={80}
          />
          {SHOP_NAME}
        </a>

        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {HEADER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.href === currentPath ? "page" : undefined}
              className="aria-[current=page]:border-primary border-b-[3px] border-transparent px-3 py-2 font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          data-cart-target
          onClick={onOpenCart}
          aria-label={`Cart, ${cartItemCount} items`}
          className="btn btn-ghost btn-square relative hidden md:inline-flex"
        >
          <Icon name="cart" className="size-6" />
          <CountBadge
            count={cartItemCount}
            className="absolute top-0 right-0"
          />
        </button>
      </div>
    </header>
  );
}
