import CountBadge from "@/components/ui/CountBadge";
import Icon from "@/components/ui/Icon";
import { HEADER_LINKS } from "@/config/shop";

type MobileTabBarProps = {
  /** Path of the page being shown, used to mark its tab as current */
  currentPath: string;
  cartItemCount: number;
  onOpenCart: () => void;
};

export default function MobileTabBar({
  currentPath,
  cartItemCount,
  onOpenCart,
}: MobileTabBarProps) {
  return (
    <nav aria-label="Sections" className="dock z-20 md:hidden">
      {HEADER_LINKS.map((link) => {
        const isCurrentPage = link.href === currentPath;

        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isCurrentPage ? "page" : undefined}
            className={isCurrentPage ? "dock-active text-primary" : undefined}
          >
            <Icon name={link.iconName} />
            <span className="dock-label">{link.shortLabel}</span>
          </a>
        );
      })}

      <button
        type="button"
        data-cart-target
        onClick={onOpenCart}
        aria-label={`Cart, ${cartItemCount} items`}
      >
        <Icon name="cart" />
        <span className="dock-label">Cart</span>
        <CountBadge
          count={cartItemCount}
          className="absolute top-1 left-1/2 ml-1"
        />
      </button>
    </nav>
  );
}
