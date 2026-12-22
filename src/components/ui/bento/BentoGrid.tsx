import type { ReactNode } from "react";

/** How many columns the grid has from the md breakpoint up. Phones always get two. */
type BentoColumns = "four" | "six";

const COLUMN_CLASSES: Record<BentoColumns, string> = {
  four: "md:grid-cols-4",
  six: "md:grid-cols-6",
};

type BentoGridProps = {
  columns?: BentoColumns;
  /** Use "ul" when every tile is an <li> */
  as?: "div" | "ul";
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A grid of tiles. Tiles choose their own size with Tailwind span classes,
 * for example `col-span-2 md:row-span-2`. Rows are at least 9rem tall and grow with their content.
 */
export default function BentoGrid(props: BentoGridProps) {
  const { columns = "six", as: Element = "div", labelledBy, className = "", children } = props;

  return (
    <Element
      aria-labelledby={labelledBy}
      className={`bento-grid grid auto-rows-[minmax(9rem,auto)] grid-cols-2 gap-3 md:auto-rows-[minmax(10.5rem,auto)] md:gap-4 ${COLUMN_CLASSES[columns]} ${className}`}
    >
      {children}
    </Element>
  );
}
