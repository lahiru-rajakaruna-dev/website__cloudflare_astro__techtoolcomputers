import { useCallback, useEffect, useState } from "react";
import type { Build } from "@/types/build";

/**
 * Remembers which build is in the spotlight, in the address bar:
 * /build-station#streamer-tower opens that build, so a link can be shared.
 */
export function useSelectedBuild(builds: Build[]) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  useEffect(() => {
    function readSlugFromAddress() {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      setSelectedSlug(builds.some((build) => build.slug === slug) ? slug : null);
    }

    readSlugFromAddress();
    window.addEventListener("hashchange", readSlugFromAddress);
    return () => window.removeEventListener("hashchange", readSlugFromAddress);
  }, [builds]);

  const selectBuild = useCallback((slug: string) => {
    window.history.replaceState(null, "", `#${slug}`);
    setSelectedSlug(slug);
  }, []);

  const clearSelection = useCallback(() => {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setSelectedSlug(null);
  }, []);

  return { selectedSlug, selectBuild, clearSelection };
}
