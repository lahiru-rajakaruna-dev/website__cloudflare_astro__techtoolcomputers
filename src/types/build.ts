/** Colour of the drawn PC shown on a build that has no picture yet */
export type BuildAccent = "red" | "blue" | "violet" | "green" | "amber";

export type BuildPart = {
  /** For example "Processor" */
  label: string;
  /** For example "AMD Ryzen 5 5600" */
  value: string;
};

/** One post on the Build Station page */
export type Build = {
  /** Used in the address of the spotlight, for example /build-station#streamer-tower */
  slug: string;
  title: string;
  /** One or two sentences, shown on the card */
  summary: string;
  /** What the build is for, shown as a tag, for example "Gaming" */
  useCase: string;
  parts: BuildPart[];
  /** Lowest price in rupees. Leave it out to show no price. */
  priceFrom?: number;
  /** Photo of the build, 4:3 shape */
  imageUrl?: string;
  imageAlt?: string;
  accent: BuildAccent;
  /** Featured builds get a card twice as large */
  isFeatured?: boolean;
};
