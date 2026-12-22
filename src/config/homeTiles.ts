import type { TileTone } from "@/components/ui/bento/BentoTile";
import { SITE_PAGES } from "./shop";

type ServiceTileLink = { type: "page"; href: string } | { type: "whatsapp"; message: string };

export type ServiceTile = {
  id: string;
  title: string;
  /** One short line under the title */
  caption: string;
  iconName: string;
  tone: TileTone;
  link: ServiceTileLink;
};

/**
 * The tiles beside the hero, one for each of the shop's services.
 * Tones alternate so that neighbouring tiles differ on both phones and desktops.
 */
export const SERVICE_TILES: ServiceTile[] = [
  {
    id: "custom-builds",
    title: "Custom PC builds",
    caption: "See recent builds",
    iconName: "build",
    tone: "red",
    link: { type: "page", href: SITE_PAGES.buildStation.href },
  },
  {
    id: "laptops",
    title: "Laptops",
    caption: "New and used",
    iconName: "Laptop",
    tone: "white",
    link: { type: "page", href: "/?category=Laptop#shop" },
  },
  {
    id: "spare-parts",
    title: "Spare parts",
    caption: "For any PC",
    iconName: "Sparepart",
    tone: "blush",
    link: { type: "page", href: "/?category=Sparepart#shop" },
  },
  {
    id: "accessories",
    title: "Accessories",
    caption: "Keyboards, mice and more",
    iconName: "Accessory",
    tone: "white",
    link: { type: "page", href: "/?category=Accessory#shop" },
  },
  {
    id: "repairs",
    title: "Repairs",
    caption: "Tell us what is wrong",
    iconName: "repair",
    tone: "ink",
    link: { type: "whatsapp", message: "Hello, I'd like to book a computer repair." },
  },
  {
    id: "visit",
    title: "Visit the shop",
    caption: "Find us on the map",
    iconName: "pin",
    tone: "white",
    link: { type: "page", href: `${SITE_PAGES.aboutUs.href}#map` },
  },
];
