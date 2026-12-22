import type { ReactNode } from "react";
import NotchedPanel from "./NotchedPanel";

type ActionPanelProps = {
  label: string;
  value: ReactNode;
  /** Sits in the smaller, left bite */
  secondaryAction: ReactNode;
  /** Sits in the larger, right bite */
  primaryAction: ReactNode;
};

/** A dark summary panel with two actions in its bites. Used at the bottom of the cart and the filters. */
export default function ActionPanel({ label, value, secondaryAction, primaryAction }: ActionPanelProps) {
  return (
    <div className="drop-shadow-soft">
      <NotchedPanel
        variant="pair"
        inset={0}
        radius={1}
        panelClassName="bg-neutral text-white"
        slots={{ bottomLeft: secondaryAction, bottomRight: primaryAction }}
      >
        <div className="space-y-1 px-5 pt-5">
          <p className="text-sm text-white/70">{label}</p>
          <p className="font-display text-2xl">{value}</p>
        </div>
      </NotchedPanel>
    </div>
  );
}
