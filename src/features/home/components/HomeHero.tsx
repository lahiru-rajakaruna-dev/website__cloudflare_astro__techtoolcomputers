import { useRef } from "react";
import { useHeroAnimation } from "@/animations/useHeroAnimation";
import BentoGrid from "@/components/ui/bento/BentoGrid";
import BentoTile, { TileArrow } from "@/components/ui/bento/BentoTile";
import Icon from "@/components/ui/Icon";
import NotchedPanel from "@/components/ui/NotchedPanel";
import type { NotchOverrides } from "@/components/ui/notched/notchTypes";
import { SERVICE_TILES, type ServiceTile } from "@/config/homeTiles";
import { HERO_WHATSAPP_MESSAGE, SITE_PAGES } from "@/config/shop";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";

/* ------------------------------------------------------------ measurements */

/** Both bites are this deep. 4rem leaves room for a 3.5rem button and its gap. */
const BITE_DEPTH_REM = 4;
const BITE_GAP_REM = 0.5;

/**
 * The hero's corners match the other tiles (--radius-tile, 1.25rem). The buttons are
 * 0.75rem, which is that radius minus the gap, so the space around them stays even.
 */
const TILE_RADIUS_REM = 1.25;

/**
 * The WhatsApp bite is on the top left and the Contact bite is on the bottom right.
 * `to` and `from` are percentages of the hero tile's width.
 */
const HERO_BITES: NotchOverrides = {
  topLeft: { to: 60, depth: BITE_DEPTH_REM },
  bottomRight: { from: 30, depth: BITE_DEPTH_REM },
};

/** A dark panel with a faint dot grid, like the holes on a circuit board */
const HERO_PANEL_CLASSES =
  "bg-ink text-white bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] bg-size-[1.25rem_1.25rem]";

const HERO_BUTTON_CLASSES =
  "btn btn-block h-full rounded-xl border-0 px-2 text-base";

/* ----------------------------------------------------------------- the hero */

function HeroTile() {
  const whatsAppButton = (
    <a
      href={buildWhatsAppChatLink(HERO_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener"
      data-hero-action
      data-hero-main-action
      className={`${HERO_BUTTON_CLASSES} btn-primary`}
    >
      Chat on WhatsApp
    </a>
  );

  const contactButton = (
    <a
      href={SITE_PAGES.contactUs.href}
      data-hero-action
      className={`${HERO_BUTTON_CLASSES} bg-neutral text-white`}
    >
      Contact us
    </a>
  );

  return (
    <NotchedPanel
      variant="diagonal"
      overrides={HERO_BITES}
      inset={0}
      radius={TILE_RADIUS_REM}
      gap={BITE_GAP_REM}
      className="min-h-[22rem]"
      panelClassName={HERO_PANEL_CLASSES}
      slots={{ topLeft: whatsAppButton, bottomRight: contactButton }}
    >
      <div className="space-y-3 px-5 py-2 md:px-6">
        <h1
          data-hero-copy
          className="font-display text-3xl leading-[1.05] text-balance sm:text-4xl md:text-5xl"
        >
          Your next PC, built your way.
        </h1>
        <p data-hero-copy className="max-w-[38ch] text-white/80">
          Custom builds, new and used laptops, spare parts and repairs.
        </p>
      </div>
    </NotchedPanel>
  );
}

/* ------------------------------------------------------------ service tiles */

function ServiceTileLink({ tile }: { tile: ServiceTile }) {
  const isWhatsApp = tile.link.type === "whatsapp";
  const href =
    tile.link.type === "page"
      ? tile.link.href
      : buildWhatsAppChatLink(tile.link.message);

  return (
    <BentoTile
      tone={tile.tone}
      href={href}
      opensInNewTab={isWhatsApp}
      className="justify-between"
    >
      <TileArrow />
      <span className="grid size-11 place-items-center rounded-full bg-current/10">
        <Icon name={tile.iconName} className="size-6" />
      </span>
      <span>
        <span className="font-display block text-lg leading-tight">
          {tile.title}
        </span>
        <span className="block text-sm opacity-70">{tile.caption}</span>
      </span>
    </BentoTile>
  );
}

/* --------------------------------------------------------------- the section */

/** The hero and one tile for each service */
export default function HomeHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  useHeroAnimation(heroRef);

  return (
    <BentoGrid>
      <div
        ref={heroRef}
        className="drop-shadow-primary col-span-2 min-h-[22rem] md:col-span-3 md:row-span-2"
      >
        <HeroTile />
      </div>

      {SERVICE_TILES.map((tile) => (
        <ServiceTileLink key={tile.id} tile={tile} />
      ))}
    </BentoGrid>
  );
}
