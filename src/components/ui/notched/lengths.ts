/**
 * A position written as "some percent of the panel plus some rem", which is
 * the only kind of position a notched panel needs. Keeping it as numbers lets
 * us do the maths, and toCss() writes the final calc() for the browser.
 */
export type Length = { percent: number; rem: number };

export const length = (percent: number, rem = 0): Length => ({ percent, rem });

export const shift = (position: Length, rem: number): Length => ({
  percent: position.percent,
  rem: position.rem + rem,
});

export const distanceBetween = (start: Length, end: Length): Length => ({
  percent: end.percent - start.percent,
  rem: end.rem - start.rem,
});

const tidy = (value: number) => Number(value.toFixed(4));

export function toCss({ percent, rem }: Length): string {
  if (percent === 0) return `${tidy(rem)}rem`;
  if (rem === 0) return `${tidy(percent)}%`;
  return `calc(${tidy(percent)}% ${rem < 0 ? "-" : "+"} ${tidy(Math.abs(rem))}rem)`;
}

const PIXELS_PER_REM = 16;

/** A rough size in pixels, only used to tell which of two positions comes first */
export function approximatePixels(position: Length, boxSizeInPixels: number): number {
  return (position.percent / 100) * boxSizeInPixels + position.rem * PIXELS_PER_REM;
}
