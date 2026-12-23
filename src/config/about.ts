/**
 * PLACEHOLDER TEXT for the About page. Replace it with the shop's own words
 * and add `imageUrl` to each facility once there are photos (4:3 shape).
 */

export const ABOUT_INTRO = {
  headline: "A computer shop that builds, fixes and sells.",
  paragraphs: [
    "We build custom PCs, repair computers, and sell new and used laptops and desktops, spare parts and accessories.",
    "Come into the shop, call us or message us on WhatsApp. Tell us what you need and we will help you get it.",
  ],
};

export const ABOUT_SERVICES = [
  { iconName: "build", label: "Custom PC builds" },
  { iconName: "Sparepart", label: "Computer spare parts" },
  { iconName: "Accessory", label: "Computer accessories" },
  { iconName: "repair", label: "Computer repair" },
  { iconName: "Laptop", label: "New and used laptops and PCs" },
];

export type Facility = {
  title: string;
  description: string;
  iconName: string;
  imageUrl?: string;
};

export const FACILITIES: Facility[] = [
  {
    title: "Showroom",
    description:
      "Look at laptops, parts and accessories in person before you buy.",
    iconName: "shop",
    imageUrl: "/about/showroom.webp",
  },
  {
    title: "Workshop",
    description: "Where we build custom PCs and repair computers.",
    iconName: "repair",
    imageUrl: "/about/build-station.webp",
  },
  {
    title: "Testing bench",
    description: "Where we test parts and machines.",
    iconName: "build",
    imageUrl: "/about/testing-station.webp",
  },
];

export const HOW_WE_WORK = [
  {
    title: "Tell us what you need",
    description: "Message us on WhatsApp, call, or visit the shop.",
  },
  {
    title: "We send a quote",
    description: "You see the parts and the price before we start.",
  },
  {
    title: "We build or repair",
    description: "We build your PC or fix your computer in our workshop.",
  },
  {
    title: "You collect it",
    description: "Pick it up from the shop. Ask us about delivery.",
  },
];
