import type { Build } from "@/types/build";

/**
 * Tailwind only keeps class names it can find written out in full,
 * so every possible span is spelled out here.
 */
const PHONE_SPAN_CLASSES: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-2",
};
const DESKTOP_SPAN_CLASSES: Record<number, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
};

/** Columns in the grid on a phone, and from md upwards */
const PHONE_COLUMNS = 2;
const DESKTOP_COLUMNS = 4;

/** A featured card is two columns wide, and two rows tall from md upwards */
const FEATURED_PHONE_CELLS = 2;
const FEATURED_DESKTOP_CELLS = 4;

/**
 * How wide the closing tile must be to fill the last row of the builds grid.
 * With no gap to fill it takes the whole row.
 */
export function getClosingTileSpanClasses(builds: Build[]): string {
  const hasFeaturedBuild = builds.some((build) => build.isFeatured);
  const regularBuildCount = builds.filter((build) => !build.isFeatured).length;

  const phoneCells =
    regularBuildCount + (hasFeaturedBuild ? FEATURED_PHONE_CELLS : 0);
  const desktopCells =
    regularBuildCount + (hasFeaturedBuild ? FEATURED_DESKTOP_CELLS : 0);

  const phoneSpan = PHONE_COLUMNS - (phoneCells % PHONE_COLUMNS);
  const desktopSpan = DESKTOP_COLUMNS - (desktopCells % DESKTOP_COLUMNS);

  return `${PHONE_SPAN_CLASSES[phoneSpan]} ${DESKTOP_SPAN_CLASSES[desktopSpan]}`;
}
