import type { Build } from "@/types/build";

/**
 * SAMPLE BUILDS. Replace them with the shop's real builds before launch.
 * Add `imageUrl` once there are photos (4:3 shape, at least 1200 x 900 px).
 *
 * Later these can come from Prismic: make a "build_post" type with the same fields
 * and fetch it the way the catalog is fetched.
 */
export const BUILDS: Build[] = [
  {
    imageUrl: "/build/custom-pc-build-1.webp",
    slug: "streamer-tower",
    title: "Streamer Tower",
    summary:
      "A fast build for gaming and streaming at once, with tidy cables behind a glass side panel.",
    useCase: "Gaming",
    accent: "red",
    isFeatured: true,
    priceFrom: 385000,
    parts: [
      { label: "Processor", value: "AMD Ryzen 5" },
      { label: "Graphics card", value: "RTX 4060, 8 GB" },
      { label: "Memory", value: "16 GB DDR4" },
      { label: "Storage", value: "1 TB NVMe SSD" },
      { label: "Power supply", value: "650 W, 80 Plus" },
      { label: "Case", value: "Mid tower, glass side" },
    ],
  },
  {
    imageUrl: "/build/custom-pc-build-2.webp",
    slug: "quiet-office",
    title: "Quiet Office Desktop",
    summary:
      "Fast enough for a busy day of spreadsheets and video calls, and almost silent.",
    useCase: "Office",
    accent: "blue",
    parts: [
      { label: "Processor", value: "Intel Core i5" },
      { label: "Memory", value: "16 GB DDR4" },
      { label: "Storage", value: "512 GB NVMe SSD" },
      { label: "Case", value: "Compact, sound-dampened" },
    ],
  },
  {
    imageUrl: "/build/custom-pc-build-3.webp",
    slug: "editing-workstation",
    title: "Editing Workstation",
    summary: "Plenty of memory and fast storage for photo and video editing.",
    useCase: "Creative work",
    accent: "violet",
    priceFrom: 520000,
    parts: [
      { label: "Processor", value: "AMD Ryzen 7" },
      { label: "Graphics card", value: "RTX 4070, 12 GB" },
      { label: "Memory", value: "32 GB DDR5" },
      { label: "Storage", value: "2 TB NVMe SSD" },
    ],
  },
  {
    imageUrl: "/build/custom-pc-build-4.webp",
    slug: "budget-starter",
    title: "Budget Starter",
    summary:
      "A first PC that keeps the price low and leaves room to upgrade later.",
    useCase: "Budget",
    accent: "green",
    parts: [
      { label: "Processor", value: "AMD Ryzen 3" },
      { label: "Memory", value: "8 GB DDR4" },
      { label: "Storage", value: "256 GB SSD" },
      { label: "Case", value: "Mid tower, mesh front" },
    ],
  },
  {
    imageUrl: "/build/custom-pc-build-5.webp",
    slug: "compact-mini-itx",
    title: "Compact Mini-ITX",
    summary: "Small enough for a shelf, strong enough for games.",
    useCase: "Small form factor",
    accent: "amber",
    parts: [
      { label: "Processor", value: "Intel Core i5" },
      { label: "Graphics card", value: "RTX 4060, 8 GB" },
      { label: "Memory", value: "16 GB DDR5" },
      { label: "Storage", value: "1 TB NVMe SSD" },
    ],
  },
  {
    imageUrl: "/build/custom-pc-build-6.webp",
    slug: "study-all-rounder",
    title: "Study All-rounder",
    summary: "Reliable for homework, browsing and the odd game at the weekend.",
    useCase: "Study",
    accent: "blue",
    parts: [
      { label: "Processor", value: "AMD Ryzen 5" },
      { label: "Memory", value: "16 GB DDR4" },
      { label: "Storage", value: "512 GB NVMe SSD" },
    ],
  },
];
