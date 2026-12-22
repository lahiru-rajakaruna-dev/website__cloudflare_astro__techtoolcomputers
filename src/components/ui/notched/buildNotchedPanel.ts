import type { CSSProperties } from "react";
import {
  approximatePixels,
  distanceBetween,
  length,
  shift,
  toCss,
  type Length,
} from "./lengths";
import type {
  Notch,
  NotchOverrides,
  PanelMeasurements,
  SlotBox,
} from "./notchTypes";

type Point = { x: Length; y: Length };

/** Only used to compare positions, so any typical size works */
const SAMPLE_WIDTH_PX = 600;
const SAMPLE_HEIGHT_PX = 400;

export function applyOverrides(
  notches: Notch[],
  overrides: NotchOverrides = {},
): Notch[] {
  return notches.map((notch) => ({ ...notch, ...overrides[notch.name] }));
}

/* ---------------------------------------------------------------- outline */

/**
 * The corners of the panel with square corners, in clockwise order.
 * Bites on the top edge cut downward, bites on the bottom edge cut upward.
 */
function buildOutline(notches: Notch[], { inset }: PanelMeasurements): Point[] {
  const xAt = (percent: number): Length =>
    length(percent, inset * (1 - percent / 50));
  const left = xAt(0);
  const right = xAt(100);
  const top = length(0, inset);
  const bottom = length(100, -inset);

  const topBites = notches
    .filter((notch) => notch.edge === "top")
    .sort((a, b) => a.from - b.from);
  const bottomBites = notches
    .filter((notch) => notch.edge === "bottom")
    .sort((a, b) => b.from - a.from);

  const corners: Point[] = [];
  const addCorner = (x: Length, y: Length) => corners.push({ x, y });

  // Top edge, left to right
  if (topBites[0]?.from !== 0) addCorner(left, top);
  for (const bite of topBites) {
    const floor = shift(top, bite.depth);
    if (bite.from > 0) {
      addCorner(xAt(bite.from), top);
      addCorner(xAt(bite.from), floor);
    } else {
      addCorner(left, floor);
    }
    if (bite.to < 100) {
      addCorner(xAt(bite.to), floor);
      addCorner(xAt(bite.to), top);
    } else {
      addCorner(right, floor);
    }
  }
  if (topBites.at(-1)?.to !== 100) addCorner(right, top);

  // Bottom edge, right to left
  if (bottomBites[0]?.to !== 100) addCorner(right, bottom);
  for (const bite of bottomBites) {
    const ceiling = shift(bottom, -bite.depth);
    if (bite.to < 100) {
      addCorner(xAt(bite.to), bottom);
      addCorner(xAt(bite.to), ceiling);
    } else {
      addCorner(right, ceiling);
    }
    if (bite.from > 0) {
      addCorner(xAt(bite.from), ceiling);
      addCorner(xAt(bite.from), bottom);
    } else {
      addCorner(left, ceiling);
    }
  }
  if (bottomBites.at(-1)?.from !== 0) addCorner(left, bottom);

  return corners;
}

/* --------------------------------------------------------------- the shape */

const pointToCss = (point: Point) => `${toCss(point.x)} ${toCss(point.y)}`;

/** Direction of travel along an edge: [1, 0] is right, [0, 1] is down, and so on */
function directionOf(from: Point, to: Point): [number, number] {
  const dx =
    approximatePixels(to.x, SAMPLE_WIDTH_PX) -
    approximatePixels(from.x, SAMPLE_WIDTH_PX);
  const dy =
    approximatePixels(to.y, SAMPLE_HEIGHT_PX) -
    approximatePixels(from.y, SAMPLE_HEIGHT_PX);
  return [
    Math.abs(dx) < 0.01 ? 0 : Math.sign(dx),
    Math.abs(dy) < 0.01 ? 0 : Math.sign(dy),
  ];
}

const moveBy = (point: Point, dx: number, dy: number): Point => ({
  x: shift(point.x, dx),
  y: shift(point.y, dy),
});

/** Cuts every corner by `radius` and joins the cuts with arcs */
function buildRoundedShape(outline: Point[], radius: number): string {
  const corners = outline.map((point, index) => {
    const before = outline[(index + outline.length - 1) % outline.length];
    const after = outline[(index + 1) % outline.length];
    const [enterX, enterY] = directionOf(before, point);
    const [leaveX, leaveY] = directionOf(point, after);

    return {
      arcStart: moveBy(point, -enterX * radius, -enterY * radius),
      arcEnd: moveBy(point, leaveX * radius, leaveY * radius),
      // A right turn is clockwise, a left turn is counter-clockwise
      turn: enterX * leaveY - enterY * leaveX > 0 ? "cw" : "ccw",
    };
  });

  const [firstCorner, ...otherCorners] = corners;
  const commands = [`from ${pointToCss(firstCorner.arcEnd)}`];

  for (const corner of [...otherCorners, firstCorner]) {
    commands.push(`line to ${pointToCss(corner.arcStart)}`);
    commands.push(
      `arc to ${pointToCss(corner.arcEnd)} of ${radius}rem ${corner.turn}`,
    );
  }
  commands.push("close");

  return `shape(${commands.join(", ")})`;
}

/** Same silhouette with square corners, for browsers without shape() */
function buildSquareShape(outline: Point[]): string {
  return `polygon(${outline.map(pointToCss).join(", ")})`;
}

/* ------------------------------------------------------------------- slots */

/** The box inside each bite, sized to leave `gap` between the content and the walls */
function buildSlotBoxes(
  notches: Notch[],
  { inset, gap }: PanelMeasurements,
): SlotBox[] {
  return notches.map((notch) => {
    const touchesLeftEnd = notch.from === 0;
    const touchesRightEnd = notch.to === 100;

    const xAt = (percent: number) =>
      length(percent, inset * (1 - percent / 50));
    const slotLeft = shift(xAt(notch.from), touchesLeftEnd ? 0 : gap);
    const slotRight = shift(xAt(notch.to), touchesRightEnd ? 0 : -gap);

    const style: CSSProperties = {
      position: "absolute",
      left: toCss(slotLeft),
      width: toCss(distanceBetween(slotLeft, slotRight)),
      height: `${notch.depth - gap}rem`,
      [notch.edge]: `${inset}rem`,
    };
    return { name: notch.name, style };
  });
}

/* ----------------------------------------------------------------- padding */

/** Space the content should keep clear of, so text never runs under a bite */
function buildContentPadding(
  notches: Notch[],
  { inset, gap }: PanelMeasurements,
  reserveBiteSpace: boolean,
) {
  const deepest = (edge: Notch["edge"]) =>
    Math.max(
      0,
      ...notches
        .filter((notch) => notch.edge === edge)
        .map((notch) => notch.depth),
    );

  const reserve = (edge: Notch["edge"]) =>
    reserveBiteSpace && deepest(edge) > 0 ? deepest(edge) + gap : 0;

  return {
    paddingTop: `${inset + reserve("top")}rem`,
    paddingBottom: `${inset + reserve("bottom")}rem`,
    paddingLeft: `${inset}rem`,
    paddingRight: `${inset}rem`,
  };
}

/* -------------------------------------------------------------- public API */

type BuildOptions = PanelMeasurements & {
  notches: Notch[];
  reserveBiteSpace: boolean;
};

export function buildNotchedPanel({
  notches,
  reserveBiteSpace,
  ...measurements
}: BuildOptions) {
  const outline = buildOutline(notches, measurements);

  return {
    outline,
    roundedShape: buildRoundedShape(outline, measurements.radius),
    squareShape: buildSquareShape(outline),
    slotBoxes: buildSlotBoxes(notches, measurements),
    contentPadding: buildContentPadding(
      notches,
      measurements,
      reserveBiteSpace,
    ),
  };
}
