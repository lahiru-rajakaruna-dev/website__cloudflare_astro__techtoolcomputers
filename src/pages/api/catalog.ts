import type { APIRoute } from "astro";
import { fetchCatalog } from "@/server/catalog/fetchCatalog";

export const prerender = false;

const CACHE_HEADER = "public, max-age=60, s-maxage=300";

export const GET: APIRoute = async ({ url }) => {
  const cacheKey = new Request(new URL("/api/catalog", url));
  const isProduction = import.meta.env.PROD;

  if (isProduction) {
    const cachedResponse = await caches.default.match(cacheKey);
    if (cachedResponse) return cachedResponse;
  }

  try {
    const response = Response.json(await fetchCatalog(), {
      headers: { "Cache-Control": CACHE_HEADER },
    });

    if (isProduction) await caches.default.put(cacheKey, response.clone());
    return response;
  } catch (error) {
    console.error("Catalog fetch failed", error);
    return Response.json({ error: "Catalog unavailable" }, { status: 502 });
  }
};
