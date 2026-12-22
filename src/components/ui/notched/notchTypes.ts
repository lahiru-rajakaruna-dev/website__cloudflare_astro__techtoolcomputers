import type { CSSProperties } from "react";

/** Each notch has a fixed name, so content is attached by name, not by position in a list */
export type NotchName =
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomCenter"
  | "bottomRight";

/**
 * One bite taken out of the top or bottom edge of a panel.
 * A bite that touches an end of the edge removes that corner of the panel.
 */
export type Notch = {
  name: NotchName;
  edge: "top" | "bottom";
  /** Where the bite starts, as a percentage of the panel width (0 is the left end) */
  from: number;
  /** Where the bite ends (100 is the right end) */
  to: number;
  /** How far the bite cuts into the panel, in rem */
  depth: number;
};

/** Changes to a variant's notches for one use, for example a narrower bite on small cards */
export type NotchOverrides = Partial<
  Record<NotchName, Partial<Pick<Notch, "from" | "to" | "depth">>>
>;

/** All in rem */
export type PanelMeasurements = {
  /** Gap between the edge of the wrapper and the panel, where the wrapper's background shows */
  inset: number;
  /** Corner radius of the panel and of every bite */
  radius: number;
  /** Space between a bite's walls and the content inside it */
  gap: number;
};

export type SlotBox = {
  name: NotchName;
  style: CSSProperties;
};
