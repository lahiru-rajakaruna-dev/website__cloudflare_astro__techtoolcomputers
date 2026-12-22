const ICON_PATHS = {
  Laptop: "M5 5h14v10H5zM2 19h20",
  "Pre-Built": "M7 3h10v18H7zM10 7h4M12 16h.01",
  Sparepart: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  Accessory: "M7 3h10v18H7zM12 3v7M7 10h10",
  Tablet: "M6 3h12v18H6zM11 18h2",
  cart: "M3 4h3l2.5 11h10L21 7H7M9 20h.01M18 20h.01",
  shop: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  build: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  repair: "M14 7a4 4 0 0 0 5 5l-9 9-4-4 9-9M15 6l3-3",
  contact: "M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c-9 2-17-6-15-15z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
  filters: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
  home: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5",
  about: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8h.01M11 12h1v5h1",
  arrow: "M7 17L17 7M9 7h8v8",
  close: "M6 6l12 12M18 6L6 18",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  previous: "M15 6l-6 6 6 6",
  next: "M9 6l6 6-6 6",
  check: "M5 13l4 4L19 7",
  plus: "M12 5v14M5 12h14",
} as const;

export type IconName = keyof typeof ICON_PATHS;

type IconProps = {
  name: string;
  className?: string;
};

export default function Icon({ name, className = "size-5" }: IconProps) {
  const path = ICON_PATHS[name as IconName] ?? ICON_PATHS.Sparepart;

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
