import type { Notch } from "./notchTypes";

export type NotchVariantName = "corner" | "diagonal" | "pair" | "trio" | "socket";

type NotchVariant = {
  summary: string;
  notches: Notch[];
};

/**
 * The panel silhouettes. To add one, add a name above and its notches here.
 * Keep at least 12% of the panel width between two bites on the same edge,
 * or the curves of neighbouring bites touch.
 */
export const NOTCH_VARIANTS: Record<NotchVariantName, NotchVariant> = {
  corner: {
    summary: "One bite in the bottom-right corner. The calm default, for a single main action.",
    notches: [{ name: "bottomRight", edge: "bottom", from: 55, to: 100, depth: 4 }],
  },

  diagonal: {
    summary: "Two bites in opposite corners. A small label at the top, the main action at the bottom.",
    notches: [
      { name: "topLeft", edge: "top", from: 0, to: 40, depth: 2.5 },
      { name: "bottomRight", edge: "bottom", from: 55, to: 100, depth: 3.5 },
    ],
  },

  pair: {
    summary: "Two bites side by side along the bottom. A quiet action beside a main one.",
    notches: [
      { name: "bottomLeft", edge: "bottom", from: 0, to: 33, depth: 3.5 },
      { name: "bottomRight", edge: "bottom", from: 45, to: 100, depth: 3.5 },
    ],
  },

  trio: {
    summary: "Three bites along the bottom, like keys on a keyboard. Three equal choices.",
    notches: [
      { name: "bottomLeft", edge: "bottom", from: 0, to: 27, depth: 4 },
      { name: "bottomCenter", edge: "bottom", from: 39, to: 61, depth: 4 },
      { name: "bottomRight", edge: "bottom", from: 73, to: 100, depth: 4 },
    ],
  },

  socket: {
    summary: "Five bites: two corners on top, two at the bottom and a deeper one between them, like a CPU socket.",
    notches: [
      { name: "topLeft", edge: "top", from: 0, to: 24, depth: 3.5 },
      { name: "topRight", edge: "top", from: 76, to: 100, depth: 3.5 },
      { name: "bottomLeft", edge: "bottom", from: 0, to: 24, depth: 3.5 },
      { name: "bottomCenter", edge: "bottom", from: 36, to: 64, depth: 4.5 },
      { name: "bottomRight", edge: "bottom", from: 76, to: 100, depth: 3.5 },
    ],
  },
};
