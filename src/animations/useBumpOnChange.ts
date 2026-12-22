import type { RefObject } from "react";
import { MOTION_ALLOWED, gsap, useGSAP } from "./registerGsap";

/** Pops an element whenever `value` changes */
export function useBumpOnChange(elementRef: RefObject<HTMLElement | null>, value: unknown) {
  useGSAP(
    () => {
      if (!elementRef.current) return;

      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.from(elementRef.current, { scale: 0.4, duration: 0.5, ease: "back.out(3)" });
      });
    },
    { dependencies: [value] },
  );
}
