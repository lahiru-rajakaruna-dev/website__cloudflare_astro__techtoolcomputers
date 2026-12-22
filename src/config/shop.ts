export const SHOP_NAME = "TechTool Computers";

/** Country code and number, digits only */
export const WHATSAPP_NUMBER = "94700000000";

export const HERO_WHATSAPP_MESSAGE =
  "Hello, I'd like to ask about a PC or a repair.";

export const ASK_US_WHATSAPP_MESSAGE =
  "Hello, I'm looking for something I could not find on your website.";

export const CONTACT_WHATSAPP_MESSAGE = "Hello, I'd like to ask you something.";

export const FOOTER_WHATSAPP_MESSAGE =
  "Hello, I have a question about your shop.";

export const PRISMIC_REPOSITORY_NAME = "your-repository-name";

export const PRODUCTS_PER_PAGE = 24;

/** Keeps the WhatsApp link from becoming too long */
export const MAXIMUM_CART_LINES = 20;

type SitePage = {
  href: string;
  /** Full name, for the top bar and the footer */
  label: string;
  /** Short name, for the mobile tab bar */
  shortLabel: string;
  iconName: string;
};

export const SITE_PAGES = {
  home: { href: "/", label: "Home", shortLabel: "Home", iconName: "home" },
  buildStation: {
    href: "/build-station",
    label: "Build Station",
    shortLabel: "Build",
    iconName: "build",
  },
  contactUs: {
    href: "/contact-us",
    label: "Contact Us",
    shortLabel: "Contact",
    iconName: "contact",
  },
  aboutUs: {
    href: "/about-us",
    label: "About Us",
    shortLabel: "About",
    iconName: "about",
  },
} as const satisfies Record<string, SitePage>;

/** Order of the links in the top bar and in the mobile tab bar */
export const HEADER_LINKS: SitePage[] = [
  SITE_PAGES.home,
  SITE_PAGES.buildStation,
  SITE_PAGES.contactUs,
  SITE_PAGES.aboutUs,
];

/** Order of the links in the footer */
export const FOOTER_LINKS: SitePage[] = [
  SITE_PAGES.home,
  SITE_PAGES.buildStation,
  SITE_PAGES.aboutUs,
  SITE_PAGES.contactUs,
];

/**
 * The shop on Google Maps.
 *
 * embedUrl:      Google Maps, find the shop, Share, Embed a map, then copy the address
 *                inside src="..." (it starts with https://www.google.com/maps/embed).
 * directionsUrl: Google Maps, find the shop, Share, Copy link.
 */
export const SHOP_MAP = {
  embedUrl: "",
  directionsUrl: "",
};

/** Placeholder details. Replace with the shop's real ones before launch. */
export const SHOP_CONTACT = {
  phoneDisplay: "070 000 0000",
  phoneLink: "tel:+94700000000",
  email: "hello@example.com",
  addressLines: ["Shop address", "City"],
  openingHours: [
    { days: "Monday to Saturday", hours: "9:00 am to 6:00 pm" },
    { days: "Sunday", hours: "Closed" },
  ],
};

export const CATEGORY_LABELS: Record<string, string> = {
  Laptop: "Laptops",
  "Pre-Built": "Pre-built PCs",
  Sparepart: "Spare parts",
  Accessory: "Accessories",
  Tablet: "Tablets",
};
