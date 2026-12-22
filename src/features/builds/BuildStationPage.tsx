import BentoGrid from "@/components/ui/bento/BentoGrid";
import BentoTile, { TileArrow } from "@/components/ui/bento/BentoTile";
import { BUILDS } from "@/config/builds";
import BuildCard from "./components/BuildCard";
import BuildRequestForm from "./components/BuildRequestForm";
import BuildSpotlight from "./components/BuildSpotlight";
import { useSelectedBuild } from "./hooks/useSelectedBuild";
import { getClosingTileSpanClasses } from "./utils/closingTileSpan";
import BGImage from "@/components/ui/BGImage";

const NEXT_STEPS = [
  "We reply on WhatsApp or by email.",
  "We send you a quote with the exact parts.",
  "You approve it and we build your PC.",
];

/**
 * Build Station: a blog of the PCs the shop has built. Pressing a card puts that build in the
 * spotlight. The request form at the bottom is for visitors who want something of their own.
 */
export default function BuildStationPage() {
  const { selectedSlug, selectBuild, clearSelection } =
    useSelectedBuild(BUILDS);

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 pt-4 pb-10">
      <BentoGrid>
        <BentoTile
          tone="ink"
          as="section"
          className="col-span-2 justify-end md:col-span-4"
        >
          <h1 className="font-display text-4xl leading-[1.05] text-balance md:text-5xl">
            Build Station
          </h1>
          <p className="mt-3 max-w-[48ch] text-white/80">
            PCs we have built for our customers. Open one to see its parts, then
            ask for one like it or tell us what you want instead.
          </p>
        </BentoTile>

        <BentoTile
          tone="red"
          href="#request"
          className="col-span-2 justify-end"
        >
          <BGImage url="/build/abstract-background.webp" classes="" />
          <TileArrow />
          <span className="font-display block text-2xl leading-tight">
            Want your own?
          </span>
          <span className="mt-1 block text-white/80">
            Tell us what you need.
          </span>
        </BentoTile>
      </BentoGrid>

      <section aria-labelledby="builds-heading" className="space-y-4">
        <h2 id="builds-heading" className="font-display text-2xl">
          Recent builds
        </h2>

        <BentoGrid as="ul" columns="four">
          {BUILDS.map((build) => (
            <BuildCard key={build.slug} build={build} onOpen={selectBuild} />
          ))}

          <li className={`flex ${getClosingTileSpanClasses(BUILDS)}`}>
            <BentoTile
              tone="ink"
              href="#request"
              className="flex-1 justify-end bg-transparent"
            >
              <TileArrow />
              <span className="font-display block text-xl leading-tight">
                Not what you had in mind?
              </span>
              <span className="mt-1 block max-w-[30ch]">
                Tell us your budget and what you will use it for.
              </span>
              <BGImage url="/build/horizontal-banner.webp" classes="" />
            </BentoTile>
          </li>
        </BentoGrid>
      </section>

      <section
        id="request"
        aria-labelledby="request-heading"
        className="scroll-mt-20 space-y-4"
      >
        <h2 id="request-heading" className="font-display text-2xl">
          Ask for a build
        </h2>

        <BentoGrid>
          <BentoTile className="col-span-2 md:col-span-4">
            <BuildRequestForm />
          </BentoTile>

          <BentoTile tone="ink" className="col-span-2 gap-5">
            <BGImage url="/build/bg-vertical.webp" />
            <h3 className="font-display text-xl">What happens next</h3>
            <ol className="space-y-4">
              {NEXT_STEPS.map((step, position) => (
                <li key={step} className="flex gap-3">
                  <span className="bg-primary grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold">
                    {position + 1}
                  </span>
                  <span className="text-white/80">{step}</span>
                </li>
              ))}
            </ol>
          </BentoTile>
        </BentoGrid>
      </section>

      <BuildSpotlight
        builds={BUILDS}
        selectedSlug={selectedSlug}
        onSelect={selectBuild}
        onClose={clearSelection}
      />
    </main>
  );
}
