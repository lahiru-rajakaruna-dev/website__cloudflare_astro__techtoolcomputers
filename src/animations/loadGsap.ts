/**
 * The only place GSAP is imported.
 *
 * GSAP starts a timer the moment it is imported. Cloudflare Workers forbid that while a file is
 * loading, and Astro renders every page in a Worker at build time. So no file may write
 * `import gsap from "gsap"` at the top. Load it here, from code that only runs in the browser.
 */

export type Gsap = typeof import("gsap")["gsap"];

let loadedGsap: Gsap | null = null;
let pendingLoad: Promise<Gsap> | null = null;

/** Loads GSAP once. Every later call gets the same copy. */
export function loadGsap(): Promise<Gsap> {
  pendingLoad ??= import("gsap")
    .then((gsapModule) => {
      loadedGsap = gsapModule.gsap;
      return loadedGsap;
    })
    .catch((error: unknown) => {
      pendingLoad = null; // let the next call try again
      throw error;
    });

  return pendingLoad;
}

/** GSAP if it has already loaded, otherwise null. Lets an animation start in the same frame. */
export function getLoadedGsap(): Gsap | null {
  return loadedGsap;
}
