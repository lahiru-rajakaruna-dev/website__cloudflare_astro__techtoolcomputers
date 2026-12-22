import type { RefObject } from "react";
import { MOTION_ALLOWED } from "./motionPreference";
import { useGsapEffect } from "./useGsapEffect";

/**
 * The text rises in, the two buttons pop out of their bites, and then the
 * WhatsApp button gives a quick double nudge every few seconds.
 */
export function useHeroAnimation(heroRef: RefObject<HTMLElement | null>) {
  useGsapEffect(
    (gsap) => {
      gsap.matchMedia(heroRef.current ?? undefined).add(MOTION_ALLOWED, () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-hero-copy]", {
            y: 24,
            opacity: 0,
            stagger: 0.12,
            duration: 0.6,
          })
          .from(
            "[data-hero-action]",
            {
              scale: 0.95,
              opacity: 0,
              stagger: 0.12,
              duration: 0.5,
              ease: "back.out(2.5)",
            },
            "-=0.2",
          );

        gsap
          .timeline({ repeat: -1, repeatDelay: 4, delay: 3 })
          .to("[data-hero-main-action]", {
            scale: 1,
            duration: 0.18,
            yoyo: true,
            repeat: 3,
            ease: "power1.inOut",
          });
      });
    },
    [],
    heroRef,
  );
}
