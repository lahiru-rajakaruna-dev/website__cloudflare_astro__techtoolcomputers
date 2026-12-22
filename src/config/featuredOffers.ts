import type { FeaturedOffer } from "@/types/featuredOffer";

/** The section has room for this many banners. Fewer offers leave the extra slots out. */
export const FEATURED_OFFER_SLOT_COUNT = 2;

/**
 * Sample offers. Replace the text, and add an `imageUrl` once the client has banner pictures.
 * Remove every offer to hide the whole section.
 *
 * Later these can come from Prismic: make a "featured_offer" type with the same fields
 * and fetch it the way the catalog is fetched.
 */
export const FEATURED_OFFERS: FeaturedOffer[] = [
  {
    id: "custom-builds",
    title: "A PC built around your budget",
    description: "Tell us what you need and we will build it for you.",
    linkHref: "/build-station",
    linkLabel: "Start a build",
  },
  {
    id: "laptops",
    title: "New and used laptops",
    description: "Pick one for work, study or gaming.",
    linkHref: "/?category=Laptop#shop",
    linkLabel: "See laptops",
    badge: "This week",
  },
];
