import { useLayoutEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { SPOTLIGHT_PIECE_ATTRIBUTE, useSpotlightAnimation } from "@/animations/useSpotlightAnimation";
import Icon from "@/components/ui/Icon";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";
import { formatPrice } from "@/features/catalog/utils/formatPrice";
import type { Build } from "@/types/build";
import { buildSpotlightRequestMessage } from "../utils/buildRequestMessage";
import BuildPicture from "./BuildPicture";

type BuildSpotlightProps = {
  builds: Build[];
  /** The build in the spotlight, or null while it is closed */
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  onClose: () => void;
};

/** Spread onto any element that should rise in when the spotlight opens or changes */
const PIECE = { [SPOTLIGHT_PIECE_ATTRIBUTE]: "" };

export default function BuildSpotlight({ builds, selectedSlug, onSelect, onClose }: BuildSpotlightProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selectedIndex = builds.findIndex((build) => build.slug === selectedSlug);
  const build = selectedIndex >= 0 ? builds[selectedIndex] : null;
  const previousBuild = builds[(selectedIndex - 1 + builds.length) % builds.length];
  const nextBuild = builds[(selectedIndex + 1) % builds.length];

  // Opens and closes the dialog. This runs before the animation below, which needs the dialog to be open.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (build && !dialog.open) {
      lightUpCardPosition(dialog, build.slug);
      dialog.showModal();
    }
    if (!build && dialog.open) dialog.close();
  }, [build]);

  useSpotlightAnimation(panelRef, selectedSlug);

  /** Pressing the dimmed area outside the panel closes the spotlight */
  function closeWhenBackdropPressed(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  function moveWithArrowKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") onSelect(previousBuild.slug);
    if (event.key === "ArrowRight") onSelect(nextBuild.slug);
  }

  return (
    <dialog
      ref={dialogRef}
      className="spotlight-dialog"
      aria-labelledby="spotlight-title"
      onClose={onClose}
      onClick={closeWhenBackdropPressed}
      onKeyDown={moveWithArrowKeys}
    >
      {build && (
        <div
          ref={panelRef}
          className="bg-base-100 rounded-tile relative grid max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-hidden md:grid-cols-2"
        >
          <div {...PIECE} className="relative min-h-56 md:min-h-[26rem]">
            <BuildPicture build={build} />

            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(previousBuild.slug)}
                aria-label={`Previous build: ${previousBuild.title}`}
                className="btn btn-circle border-0 bg-white/90"
              >
                <Icon name="previous" />
              </button>
              <button
                type="button"
                onClick={() => onSelect(nextBuild.slug)}
                aria-label={`Next build: ${nextBuild.title}`}
                className="btn btn-circle border-0 bg-white/90"
              >
                <Icon name="next" />
              </button>
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
                {selectedIndex + 1} of {builds.length}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto p-5 md:p-8">
            <span {...PIECE} className="bg-blush w-fit rounded-full px-3 py-1 text-xs font-semibold">
              {build.useCase}
            </span>

            <h2 {...PIECE} id="spotlight-title" className="font-display text-2xl leading-tight md:text-3xl">
              {build.title}
            </h2>

            <p {...PIECE} className="text-base-content/80">
              {build.summary}
            </p>

            <dl {...PIECE} className="divide-base-300 divide-y text-sm">
              {build.parts.map((part) => (
                <div key={part.label} className="flex justify-between gap-4 py-2">
                  <dt className="text-base-content/60">{part.label}</dt>
                  <dd className="text-right font-medium">{part.value}</dd>
                </div>
              ))}
            </dl>

            {build.priceFrom && (
              <p {...PIECE} className="font-display text-xl">
                From {formatPrice(build.priceFrom)}
              </p>
            )}

            <a
              {...PIECE}
              href={buildWhatsAppChatLink(
                buildSpotlightRequestMessage(build.title, `${window.location.origin}/build-station#${build.slug}`),
              )}
              target="_blank"
              rel="noopener"
              className="btn btn-primary btn-lg mt-auto rounded-xl"
            >
              Request a build like this
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="btn btn-circle absolute top-3 right-3 border-0 bg-white/90"
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </dialog>
  );
}

/** Tells the dimmed backdrop where to put its pool of light: the centre of the pressed card */
function lightUpCardPosition(dialog: HTMLDialogElement, slug: string) {
  const card = document.querySelector(`[data-build-card="${CSS.escape(slug)}"]`);
  if (!card) return;

  const box = card.getBoundingClientRect();
  dialog.style.setProperty("--spot-x", `${box.left + box.width / 2}px`);
  dialog.style.setProperty("--spot-y", `${box.top + box.height / 2}px`);
}
