import type { DependencyList, RefObject } from "react";
import { getLoadedGsap, loadGsap, type Gsap } from "./loadGsap";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

/**
 * Runs `createAnimations` in the browser once GSAP is ready, and undoes everything it made
 * (tweens, media queries) when the dependencies change or the component goes away.
 *
 * If GSAP is already loaded, the animations start in the same frame, before the browser paints.
 * Nothing here runs on the server, so GSAP is never loaded there.
 *
 * @param scope Selectors such as "[data-hero-copy]" only match inside this element
 */
export function useGsapEffect(
  createAnimations: (gsap: Gsap) => void,
  dependencies: DependencyList,
  scope?: RefObject<Element | null>,
) {
  useIsomorphicLayoutEffect(() => {
    let isCancelled = false;
    let animationContext: ReturnType<Gsap["context"]> | undefined;

    const start = (gsap: Gsap) => {
      if (isCancelled) return;
      animationContext = gsap.context(() => createAnimations(gsap), scope?.current ?? undefined);
    };

    const alreadyLoadedGsap = getLoadedGsap();
    if (alreadyLoadedGsap) {
      start(alreadyLoadedGsap);
    } else {
      // Animations are decoration, so a failed download must not break the page
      loadGsap().then(start, () => undefined);
    }

    return () => {
      isCancelled = true;
      animationContext?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
