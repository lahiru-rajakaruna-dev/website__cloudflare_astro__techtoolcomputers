import { useCallback, useEffect, useState } from "react";
import type { Product } from "@/types/product";

type CatalogStatus = "idle" | "loading" | "ready" | "failed";

/** Shared by every component on the page, so the catalog is only requested once */
let sharedCatalogRequest: Promise<Product[]> | null = null;

function requestCatalog(): Promise<Product[]> {
  sharedCatalogRequest ??= fetch("/api/catalog")
    .then((response) => {
      if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
      return response.json() as Promise<Product[]>;
    })
    .catch((error) => {
      sharedCatalogRequest = null; // let the next try start fresh
      throw error;
    });

  return sharedCatalogRequest;
}

type UseProductCatalogOptions = {
  /** Set to false to wait. The site header only needs prices once the cart has something in it. */
  enabled?: boolean;
};

export function useProductCatalog({ enabled = true }: UseProductCatalogOptions = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<CatalogStatus>(enabled ? "loading" : "idle");

  const loadProducts = useCallback(async (shouldForceReload = false) => {
    if (shouldForceReload) sharedCatalogRequest = null;

    setStatus("loading");
    try {
      setProducts(await requestCatalog());
      setStatus("ready");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }, []);

  useEffect(() => {
    if (enabled) loadProducts();
  }, [enabled, loadProducts]);

  return { products, status, reloadProducts: () => loadProducts(true) };
}
