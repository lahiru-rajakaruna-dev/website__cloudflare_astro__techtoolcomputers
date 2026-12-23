import Icon from "@/components/ui/Icon";
import { formatPrice } from "@/features/catalog/utils/formatPrice";
import type { Build } from "@/types/build";
import BuildPicture from "./BuildPicture";

type BuildCardProps = {
  build: Build;
  onOpen: (slug: string) => void;
};

export default function BuildCard({ build, onOpen }: BuildCardProps) {
  const sizeClasses = build.isFeatured ? "col-span-2 md:row-span-2" : "";
  const pictureClasses = build.isFeatured
    ? "aspect-4/3 md:aspect-auto md:flex-1"
    : "aspect-4/3";

  return (
    <li className={sizeClasses}>
      <article
        data-build-card={build.slug}
        className="group bg-base-100 shadow-tile rounded-tile has-focus-visible:outline-primary relative flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lift has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
      >
        <div className={`relative overflow-hidden ${pictureClasses}`}>
          <div className="size-full transition-transform duration-500 group-hover:scale-105">
            <BuildPicture build={build} />
          </div>
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            {build.useCase}
          </span>
        </div>

        <div className="space-y-1.5 p-4">
          <h3 className="font-display text-base leading-tight">
            {/* The button stretches over the whole card, so the card is one big tap target */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(build.slug)}
              className="text-left outline-none after:absolute after:inset-0 after:content-['']"
            >
              {build.title}
            </button>
          </h3>

          <p className="text-base-content/70 line-clamp-2 text-sm">
            {build.summary}
          </p>

          <p className="flex items-center gap-1 pt-1 text-sm font-semibold">
            {build.priceFrom
              ? `From ${formatPrice(build.priceFrom)}`
              : "View build"}
            <Icon
              name="next"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </p>
        </div>
      </article>
    </li>
  );
}
