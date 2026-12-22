import FeaturedOffers from "@/features/offers/FeaturedOffers";
import ShopSection from "@/features/shop/ShopSection";
import HomeHero from "./components/HomeHero";

/** The home page: the hero, the featured offers, then the shop */
export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 pt-4 pb-10">
      <HomeHero />
      <FeaturedOffers />
      <ShopSection />
    </main>
  );
}
