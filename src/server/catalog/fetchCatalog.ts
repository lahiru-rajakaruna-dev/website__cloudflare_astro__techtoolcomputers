import { createClient } from "@prismicio/client";
import { PRISMIC_REPOSITORY_NAME } from "@/config/shop";
import type { Product } from "@/types/product";
import { mapCatalogItem } from "./mapCatalogItem";

export async function fetchCatalog(): Promise<Product[]> {
  const prismicClient = createClient(PRISMIC_REPOSITORY_NAME);

  const documents = await prismicClient.getAllByType("catalog_item", {
    fetchLinks: ["brand.name", "category.name"],
  });

  return documents.map(mapCatalogItem);
}
