import BentoGrid from "@/components/ui/bento/BentoGrid";
import BentoTile from "@/components/ui/bento/BentoTile";
import Icon from "@/components/ui/Icon";
import MapTile from "@/components/ui/MapTile";
import NotchedPanel from "@/components/ui/NotchedPanel";
import type { NotchOverrides } from "@/components/ui/notched/notchTypes";
import { CONTACT_WHATSAPP_MESSAGE, SHOP_CONTACT, SHOP_MAP, SITE_PAGES } from "@/config/shop";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";
import QuickMessageForm from "./components/QuickMessageForm";

/**
 * Three bites with 13% teeth between them. A tooth must be at least twice the corner radius wide
 * (40px), and 13% of the narrowest phone tile (326px) is just over that.
 */
const CONTACT_BITES: NotchOverrides = {
  bottomLeft: { to: 23 },
  bottomCenter: { from: 36, to: 64 },
  bottomRight: { from: 77 },
};

const BITE_BUTTON_CLASSES = "btn btn-block h-full rounded-xl border-0 px-1 text-sm";

/** Where "Find us" goes: Google Maps if the shop has set a link, otherwise the map on the About page */
const FIND_US_HREF = SHOP_MAP.directionsUrl || `${SITE_PAGES.aboutUs.href}#map`;
const FIND_US_OPENS_NEW_TAB = Boolean(SHOP_MAP.directionsUrl);

type DetailTileProps = {
  iconName: string;
  label: string;
  value: string;
  href: string;
  className: string;
};

/** A phone number or an email address, as a tile that can be pressed */
function DetailTile({ iconName, label, value, href, className }: DetailTileProps) {
  return (
    <BentoTile href={href} className={`justify-between gap-3 ${className}`}>
      <span className="bg-blush grid size-10 place-items-center rounded-full">
        <Icon name={iconName} />
      </span>
      <span>
        <span className="text-base-content/60 block text-sm">{label}</span>
        <span className="font-display block text-lg leading-tight break-all">{value}</span>
      </span>
    </BentoTile>
  );
}

/** Contact Us: ways to reach the shop, a quick message and the map */
export default function ContactPage() {
  const bites = {
    bottomLeft: (
      <a href={SHOP_CONTACT.phoneLink} className={`${BITE_BUTTON_CLASSES} bg-white text-ink`}>
        Call
      </a>
    ),
    bottomCenter: (
      <a
        href={buildWhatsAppChatLink(CONTACT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener"
        className={`${BITE_BUTTON_CLASSES} btn-primary`}
      >
        WhatsApp
      </a>
    ),
    bottomRight: (
      <a
        href={FIND_US_HREF}
        target={FIND_US_OPENS_NEW_TAB ? "_blank" : undefined}
        rel={FIND_US_OPENS_NEW_TAB ? "noopener" : undefined}
        className={`${BITE_BUTTON_CLASSES} bg-white text-ink`}
      >
        Find us
      </a>
    ),
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pt-4 pb-10">
      <BentoGrid>
        <div className="drop-shadow-primary col-span-2 min-h-[18rem] md:col-span-4">
          <NotchedPanel
            variant="trio"
            overrides={CONTACT_BITES}
            inset={0}
            radius={1.25}
            panelClassName="bg-ink text-white"
            slots={bites}
          >
            <div className="space-y-3 px-5 pt-6 md:px-6 md:pt-8">
              <h1 className="font-display text-4xl leading-[1.05] md:text-5xl">Talk to us</h1>
              <p className="max-w-[40ch] text-white/80">Call, message or visit, whichever is easiest for you.</p>
            </div>
          </NotchedPanel>
        </div>

        <BentoTile className="col-span-2 md:row-span-2">
          <QuickMessageForm />
        </BentoTile>

        <DetailTile
          iconName="contact"
          label="Call us"
          value={SHOP_CONTACT.phoneDisplay}
          href={SHOP_CONTACT.phoneLink}
          className="col-span-2 md:col-span-2"
        />
        <DetailTile
          iconName="mail"
          label="Email us"
          value={SHOP_CONTACT.email}
          href={`mailto:${SHOP_CONTACT.email}`}
          className="col-span-2 md:col-span-2"
        />

        <BentoTile tone="blush" as="section" className="col-span-2 gap-2 md:col-span-3">
          <h2 className="font-display text-xl">Visit the shop</h2>
          <address className="space-y-0.5 not-italic">
            {SHOP_CONTACT.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
        </BentoTile>

        <BentoTile tone="ink" as="section" className="col-span-2 gap-2 md:col-span-3">
          <h2 className="font-display text-xl">Opening hours</h2>
          <dl className="space-y-1 text-white/80">
            {SHOP_CONTACT.openingHours.map((entry) => (
              <div key={entry.days} className="flex justify-between gap-4">
                <dt>{entry.days}</dt>
                <dd>{entry.hours}</dd>
              </div>
            ))}
          </dl>
        </BentoTile>

        <MapTile className="col-span-2 md:col-span-6" />
      </BentoGrid>
    </main>
  );
}
