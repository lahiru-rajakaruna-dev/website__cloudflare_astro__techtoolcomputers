import { useEffect, useRef, type RefObject } from "react";
import { loadGsap } from "./loadGsap";
import { MOTION_ALLOWED } from "./motionPreference";
import { useGsapEffect } from "./useGsapEffect";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

/** Mark each piece of the spotlight that should rise in with this attribute */
export const SPOTLIGHT_PIECE_ATTRIBUTE = "data-spotlight-piece";

/**
 * Opening: the spotlight grows out of the card that was pressed, then its content rises in.
 * Moving to another build: only the content rises in again.
 */
export function useSpotlightAnimation(panelRef: RefObject<HTMLElement | null>, selectedSlug: string | null) {
  /** The build shown last time, or null while the spotlight was closed */
  const previousSlugRef = useRef<string | null>(null);
  const wasAlreadyOpenRef = useRef(false);

  // Download GSAP while the visitor is still looking at the cards, so the first opening is smooth
  useEffect(() => {
    loadGsap().catch(() => undefined);
  }, []);

  // Declared before the animation below, so it runs first
  useIsomorphicLayoutEffect(() => {
    wasAlreadyOpenRef.current = previousSlugRef.current !== null;
    previousSlugRef.current = selectedSlug;
  }, [selectedSlug]);

  useGsapEffect(
    (gsap) => {
      const panel = panelRef.current;
      if (!panel || !selectedSlug) return;

      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        const pieces = panel.querySelectorAll(`[${SPOTLIGHT_PIECE_ATTRIBUTE}]`);

        if (wasAlreadyOpenRef.current) {
          gsap.from(pieces, { y: 14, opacity: 0, stagger: 0.05, duration: 0.35, ease: "power2.out" });
          return;
        }

        const card = document.querySelector(`[data-build-card="${CSS.escape(selectedSlug)}"]`);
        if (card) {
          const cardBox = card.getBoundingClientRect();
          const panelBox = panel.getBoundingClientRect();

          gsap.from(panel, {
            x: cardBox.left - panelBox.left,
            y: cardBox.top - panelBox.top,
            scaleX: cardBox.width / panelBox.width,
            scaleY: cardBox.height / panelBox.height,
            transformOrigin: "top left",
            duration: 0.55,
            ease: "power3.out",
          });
        } else {
          gsap.from(panel, { scale: 0.94, opacity: 0, duration: 0.35, ease: "power3.out" });
        }

        gsap.from(pieces, { y: 14, opacity: 0, stagger: 0.06, duration: 0.4, delay: 0.25, ease: "power2.out" });
      });
    },
    [selectedSlug],
  );
}
