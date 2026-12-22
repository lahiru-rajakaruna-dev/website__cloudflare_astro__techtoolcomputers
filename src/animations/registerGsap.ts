import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

/** Use with gsap.matchMedia so animations respect the visitor's motion setting */
export const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";

export { gsap, useGSAP };
