import type { BuildAccent } from "@/types/build";

type AccentColors = {
  /** The glowing colour of the fans and the light strip */
  glow: string;
  /** The dark tint of the background */
  backdrop: string;
};

const ACCENT_COLORS: Record<BuildAccent, AccentColors> = {
  red: { glow: "#ff3b44", backdrop: "#4a0a10" },
  blue: { glow: "#4da3ff", backdrop: "#0c2a57" },
  violet: { glow: "#a78bfa", backdrop: "#2b1a63" },
  green: { glow: "#34d399", backdrop: "#0b3b2c" },
  amber: { glow: "#fbbf24", backdrop: "#4a2f06" },
};

const FAN_HEIGHTS = [62, 102, 142];

/** A drawn PC with glowing fans, shown on a build until it has a photo */
export default function BuildArt({ accent }: { accent: BuildAccent }) {
  const { glow, backdrop } = ACCENT_COLORS[accent];

  return (
    <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <rect width="320" height="240" fill={backdrop} />
      <circle cx="160" cy="120" r="104" fill={glow} opacity="0.16" />
      <ellipse cx="160" cy="214" rx="72" ry="6" fill={glow} opacity="0.3" />

      {/* The case and its glass side panel */}
      <rect x="104" y="28" width="112" height="176" rx="12" fill="#12112f" stroke="#33316b" strokeWidth="2" />
      <rect x="112" y="36" width="96" height="160" rx="7" fill="#191845" />

      {/* Three front fans */}
      {FAN_HEIGHTS.map((y) => (
        <g key={y}>
          <circle cx="132" cy={y} r="17" fill="#0f0e2e" stroke={glow} strokeWidth="3" />
          <circle cx="132" cy={y} r="9" fill="none" stroke={glow} strokeWidth="1.5" opacity="0.45" />
          <circle cx="132" cy={y} r="3.5" fill={glow} />
        </g>
      ))}

      {/* Motherboard, processor cooler and memory */}
      <rect x="158" y="48" width="44" height="76" rx="3" fill="#221f5a" />
      <circle cx="178" cy="76" r="14" fill="#14123a" stroke={glow} strokeWidth="2" />
      <circle cx="178" cy="76" r="3" fill={glow} opacity="0.8" />
      <rect x="188" y="100" width="3" height="20" rx="1" fill={glow} opacity="0.85" />
      <rect x="194" y="100" width="3" height="20" rx="1" fill={glow} opacity="0.85" />

      {/* Graphics card */}
      <rect x="152" y="136" width="54" height="14" rx="3" fill="#2b2970" />
      <circle cx="168" cy="143" r="4.5" fill="none" stroke={glow} strokeWidth="1.5" />
      <circle cx="190" cy="143" r="4.5" fill="none" stroke={glow} strokeWidth="1.5" />

      {/* Power supply, light strip and feet */}
      <rect x="112" y="172" width="96" height="24" fill="#0d0c27" />
      <rect x="112" y="172" width="96" height="1.5" fill={glow} opacity="0.5" />
      <rect x="205" y="40" width="3" height="128" rx="1.5" fill={glow} />
      <rect x="116" y="204" width="14" height="5" rx="2" fill="#33316b" />
      <rect x="190" y="204" width="14" height="5" rx="2" fill="#33316b" />
    </svg>
  );
}
