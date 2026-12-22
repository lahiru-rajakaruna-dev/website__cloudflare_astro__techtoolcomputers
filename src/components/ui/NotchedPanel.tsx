import type { CSSProperties, ReactNode } from "react";
import { applyOverrides, buildNotchedPanel } from "./notched/buildNotchedPanel";
import { NOTCH_VARIANTS, type NotchVariantName } from "./notched/notchVariants";
import type { NotchName, NotchOverrides } from "./notched/notchTypes";

type NotchedPanelProps = {
  /** The silhouette, from notched/notchVariants.ts */
  variant: NotchVariantName;
  /** Content for each bite, by name. A bite with no content stays empty. */
  slots: Partial<Record<NotchName, ReactNode>>;
  /** Colour of the panel, for example "bg-indigo-950 text-white" */
  panelClassName: string;
  /** Classes for the wrapper. Its background shows around the panel and inside the bites. */
  className?: string;
  /** Adjust one variant's bites for this use */
  overrides?: NotchOverrides;
  /** In rem. Gap between the wrapper edge and the panel. */
  inset?: number;
  /** In rem. Corner radius of the panel and the bites. */
  radius?: number;
  /** In rem. Space between a bite's walls and its content. */
  gap?: number;
  /** Keep children clear of the bites. Turn off to lay out the space beside a bite yourself. */
  reserveBiteSpace?: boolean;
  children: ReactNode;
};

/**
 * A panel with bites out of its edges, each holding its own content.
 *
 * The panel is clipped, but the bite content sits outside the clip, so it is
 * never cut off. Children are inside the clip, so they can never spill out
 * of the silhouette.
 */
export default function NotchedPanel(props: NotchedPanelProps) {
  const {
    variant,
    slots,
    panelClassName,
    className = "",
    overrides,
    inset = 1,
    radius = 1,
    gap = 0.5,
    reserveBiteSpace = true,
    children,
  } = props;

  const notches = applyOverrides(NOTCH_VARIANTS[variant].notches, overrides);
  const panel = buildNotchedPanel({
    notches,
    inset,
    radius,
    gap,
    reserveBiteSpace,
  });

  // Both shapes are handed to CSS, which uses the rounded one wherever the browser supports it
  const panelStyle = {
    "--notch-square": panel.squareShape,
    "--notch-rounded": panel.roundedShape,
    ...panel.contentPadding,
  } as CSSProperties;

  return (
    <div className={`relative flex h-full flex-col ${className}`}>
      <div
        className={`notched-clip relative flex-1 ${panelClassName}`}
        style={{
          ...panelStyle,
        }}
      >
        <div
          className="z-[-1] absolute inset-0 w-full h-[300%]"
          style={{
            background:
              "url(/home-hero.webp) bottom / cover no-repeat fixed, linear-gradient(135deg, hsla(250, 80%, 40%, .3), hsla(230, 60%, 60%, .1)) center / cover no-repeat",
          }}
        ></div>
        {children}
      </div>

      {panel.slotBoxes.map(({ name, style }) =>
        slots[name] ? (
          <div key={name} style={style}>
            {slots[name]}
          </div>
        ) : null,
      )}
    </div>
  );
}
