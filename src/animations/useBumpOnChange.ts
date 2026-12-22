import type { RefObject } from "react";
import { MOTION_ALLOWED } from "./motionPreference";
import { useGsapEffect } from "./useGsapEffect";

/** Pops an element whenever `value` changes */
export function useBumpOnChange(elementRef: RefObject<HTMLElement | null>, value: unknown) {
  useGsapEffect(
    (gsap) => {
      const element = elementRef.current;
      if (!element) return;

      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.from(element, { scale: 0.4, duration: 0.5, ease: "back.out(3)" });
      });
    },
    [value],
  );
}
