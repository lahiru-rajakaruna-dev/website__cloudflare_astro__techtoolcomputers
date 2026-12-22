import { FEATURED_OFFER_SLOT_COUNT, FEATURED_OFFERS } from "@/config/featuredOffers";
import OfferBanner from "./components/OfferBanner";

/** Alternates by position so neighbouring banners look different */
const BANNER_TONES = ["dark", "red"] as const;

export default function FeaturedOffers() {
  const offersToShow = FEATURED_OFFERS.slice(0, FEATURED_OFFER_SLOT_COUNT);

  if (offersToShow.length === 0) return null;

  return (
    <section aria-labelledby="featured-offers-heading" className="space-y-4">
      <h2 id="featured-offers-heading" className="font-display text-2xl">
        Featured offers
      </h2>

      <ul className="grid gap-4 md:grid-cols-2">
        {offersToShow.map((offer, position) => (
          <OfferBanner key={offer.id} offer={offer} tone={BANNER_TONES[position % BANNER_TONES.length]} />
        ))}
      </ul>
    </section>
  );
}
