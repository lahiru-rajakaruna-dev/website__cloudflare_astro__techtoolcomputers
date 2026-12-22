import NotchedPanel from "@/components/ui/NotchedPanel";
import type { NotchOverrides } from "@/components/ui/notched/notchTypes";
import type { FeaturedOffer } from "@/types/featuredOffer";

/* ------------------------------------------------------------ measurements */

/** A banner is only about 120px tall on a phone, so its bites are shallower than the hero's */
const CTA_BITE_DEPTH_REM = 3.25;
const BADGE_BITE_DEPTH_REM = 2.5;
const BITE_GAP_REM = 0.5;

/** The same corner radius as every other tile. Buttons are 0.75rem: this minus the gap around them. */
const BANNER_RADIUS_REM = 1.25;

/** `from` and `to` are percentages of the banner's width */
const BANNER_BITES: NotchOverrides = {
  topLeft: { to: 36, depth: BADGE_BITE_DEPTH_REM },
  bottomRight: { from: 55, depth: CTA_BITE_DEPTH_REM },
};

/* ------------------------------------------------------------------ styling */

type BannerTone = "dark" | "red";

/** Colours of the banner made from text, used when an offer has no picture */
const TEXT_BANNER_CLASSES: Record<BannerTone, string> = {
  dark: "bg-indigo-950 text-white",
  red: "bg-primary-deep text-white",
};

/* --------------------------------------------------------------- the pieces */

function BannerImage({ offer }: { offer: FeaturedOffer }) {
  return (
    <img
      src={offer.imageUrl}
      alt={offer.imageAlt ?? offer.title}
      width={1800}
      height={600}
      loading="lazy"
      decoding="async"
      className="size-full object-cover"
    />
  );
}

/** The banner made from the offer's own words, with the text kept clear of the bites */
function TextBanner({ offer }: { offer: FeaturedOffer }) {
  return (
    <div className="absolute inset-y-0 left-0 flex w-[55%] flex-col justify-end gap-1 p-4">
      <h3 className="font-display text-base leading-tight text-balance md:text-xl">{offer.title}</h3>
      <p className="hidden text-sm text-white/80 sm:block">{offer.description}</p>
    </div>
  );
}

function BannerBadge({ text }: { text: string }) {
  return (
    <span className="bg-primary flex size-full items-center justify-center rounded-xl text-xs font-semibold text-white">
      {text}
    </span>
  );
}

function BannerLink({ offer }: { offer: FeaturedOffer }) {
  return (
    <a
      href={offer.linkHref}
      aria-label={`${offer.linkLabel}: ${offer.title}`}
      className="btn bg-neutral btn-block h-full rounded-xl border-0 px-2 text-sm text-white"
    >
      {offer.linkLabel}
    </a>
  );
}

/* --------------------------------------------------------------- the banner */

type OfferBannerProps = {
  offer: FeaturedOffer;
  tone: BannerTone;
};

export default function OfferBanner({ offer, tone }: OfferBannerProps) {
  const hasBadge = Boolean(offer.badge);

  return (
    <li className="drop-shadow-soft transition-transform hover:-translate-y-1">
      <NotchedPanel
        // The extra top-left bite only appears when the offer has a badge
        variant={hasBadge ? "diagonal" : "corner"}
        overrides={BANNER_BITES}
        slots={{
          topLeft: hasBadge ? <BannerBadge text={offer.badge ?? ""} /> : undefined,
          bottomRight: <BannerLink offer={offer} />,
        }}
        inset={0}
        radius={BANNER_RADIUS_REM}
        gap={BITE_GAP_REM}
        reserveBiteSpace={false}
        className="aspect-[3/1]"
        panelClassName={offer.imageUrl ? "bg-base-300" : TEXT_BANNER_CLASSES[tone]}
      >
        {offer.imageUrl ? <BannerImage offer={offer} /> : <TextBanner offer={offer} />}
      </NotchedPanel>
    </li>
  );
}
