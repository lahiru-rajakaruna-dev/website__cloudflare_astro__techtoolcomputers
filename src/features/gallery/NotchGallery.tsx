import NotchedPanel from "@/components/ui/NotchedPanel";
import { NOTCH_VARIANTS, type NotchVariantName } from "@/components/ui/notched/notchVariants";
import type { NotchName } from "@/components/ui/notched/notchTypes";

const SLOT_LABELS: Record<NotchName, string> = {
  topLeft: "Top left",
  topRight: "Top right",
  bottomLeft: "Bottom left",
  bottomCenter: "Centre",
  bottomRight: "Bottom right",
};

const VARIANT_NAMES = Object.keys(NOTCH_VARIANTS) as NotchVariantName[];

function buildSampleSlots(variantName: NotchVariantName) {
  const slots: Partial<Record<NotchName, JSX.Element>> = {};

  for (const notch of NOTCH_VARIANTS[variantName].notches) {
    slots[notch.name] = (
      <span className="btn btn-block h-full border-0 bg-white px-1 text-xs text-primary-deep">
        {SLOT_LABELS[notch.name]}
      </span>
    );
  }
  return slots;
}

/** A preview page: every silhouette, with sample content in each bite. Safe to delete. */
export default function NotchGallery() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <h1 className="font-display text-3xl">Notched panel variants</h1>

      <div className="grid gap-10 lg:grid-cols-2">
        {VARIANT_NAMES.map((variantName) => {
          const { summary, notches } = NOTCH_VARIANTS[variantName];

          return (
            <section key={variantName} className="space-y-3">
              <h2 className="text-xl font-semibold">
                {variantName}, {notches.length} {notches.length === 1 ? "bite" : "bites"}
              </h2>
              <p className="text-base-content/70 max-w-prose">{summary}</p>

              <div className="drop-shadow-primary">
                <NotchedPanel
                  variant={variantName}
                  slots={buildSampleSlots(variantName)}
                  className="from-primary to-primary-deep min-h-64 rounded-[2rem] bg-linear-135 from-55% to-55%"
                  panelClassName="bg-indigo-950 text-white"
                >
                  <p className="font-display px-6 pt-6 text-2xl text-balance">Your next PC, built your way.</p>
                </NotchedPanel>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
