import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

/** The fill of a tile. White tiles have a soft shadow, coloured tiles are flat. */
export type TileTone = "white" | "ink" | "red" | "blush";

const TONE_CLASSES: Record<TileTone, string> = {
  white: "bg-base-100 text-base-content shadow-tile",
  ink: "bg-ink text-white",
  red: "bg-primary text-white",
  blush: "bg-blush text-base-content",
};

const LINK_CLASSES =
  "group transition duration-200 hover:-translate-y-1 hover:shadow-lift active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

type BentoTileProps = {
  tone?: TileTone;
  /** Makes the whole tile a link */
  href?: string;
  /** Opens a link in a new tab */
  opensInNewTab?: boolean;
  as?: "div" | "section" | "article";
  id?: string;
  ariaLabel?: string;
  /** Layout classes, for example "col-span-2 md:row-span-2" */
  className?: string;
  /** Turn off for tiles that fill themselves edge to edge, such as maps and pictures */
  hasPadding?: boolean;
  children: ReactNode;
};

/** One tile in a bento grid */
export default function BentoTile(props: BentoTileProps) {
  const {
    tone = "white",
    href,
    opensInNewTab = false,
    as: Element = "div",
    id,
    ariaLabel,
    className = "",
    hasPadding = true,
    children,
  } = props;

  const classes = [
    "relative flex flex-col overflow-hidden rounded-tile",
    TONE_CLASSES[tone],
    hasPadding ? "p-4 md:p-5" : "",
    href ? LINK_CLASSES : "",
    className,
  ].join(" ");

  if (href) {
    return (
      <a
        id={id}
        href={href}
        aria-label={ariaLabel}
        target={opensInNewTab ? "_blank" : undefined}
        rel={opensInNewTab ? "noopener" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Element id={id} aria-label={ariaLabel} className={classes}>
      {children}
    </Element>
  );
}

/** The small arrow in the corner of a link tile. It nudges when the tile is hovered. */
export function TileArrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-4 right-4 grid size-8 place-items-center rounded-full bg-current/10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}
    >
      <Icon name="arrow" className="size-4" />
    </span>
  );
}
