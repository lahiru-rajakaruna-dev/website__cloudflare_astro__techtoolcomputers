import BentoTile from "@/components/ui/bento/BentoTile";
import Icon from "@/components/ui/Icon";
import { SHOP_MAP } from "@/config/shop";

type MapTileProps = {
  /** Layout classes, for example "col-span-2 md:col-span-4" */
  className?: string;
};

/** The shop on Google Maps. Set the address of the map in SHOP_MAP, in config/shop.ts. */
export default function MapTile({ className = "" }: MapTileProps) {
  return (
    <BentoTile
      id="map"
      as="section"
      ariaLabel="Map showing where the shop is"
      hasPadding={false}
      className={`min-h-72 scroll-mt-20 ${className}`}
    >
      {SHOP_MAP.embedUrl ? (
        <iframe
          src={SHOP_MAP.embedUrl}
          title="Map showing where the shop is"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="bg-base-300/60 absolute inset-0 grid place-items-center p-6 text-center">
          <div className="space-y-2">
            <Icon name="pin" className="mx-auto size-8" />
            <p className="font-display text-lg">Map coming soon</p>
            {import.meta.env.DEV && (
              <p className="text-base-content/70 max-w-[40ch] text-sm">
                Developer note: paste the Google Maps embed address into
                SHOP_MAP.embedUrl in config/shop.ts.
              </p>
            )}
          </div>
        </div>
      )}
    </BentoTile>
  );
}
