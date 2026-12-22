import { asText } from "@prismicio/client";
import type { Product } from "@/types/product";

/** Reads a Select field, or the `name` of a linked document */
function readLabel(field: any): string | null {
  if (typeof field === "string") return field || null;
  return field?.data?.name ?? null;
}

/** Accepts a single Image field or a repeatable group of images */
function readFirstImageUrl(images: any): string | null {
  if (!images) return null;
  if (!Array.isArray(images)) return images.url ?? null;

  for (const groupItem of images) {
    const imageField: any = Object.values(groupItem).find((value: any) => value?.url);
    if (imageField) return imageField.url;
  }
  return null;
}

export function mapCatalogItem(document: any): Product {
  const { data, uid } = document;
  const title = typeof data.title === "string" ? data.title : asText(data.title);

  return {
    uid,
    title: title || uid,
    category: readLabel(data.category),
    brand: readLabel(data.brand),
    condition: readLabel(data.condition),
    isAvailable: data.availability === true,
    price: data.price ?? null,
    warrantyMonths: data.warranty_months ?? null,
    delivery: readLabel(data.delivery),
    imageUrl: readFirstImageUrl(data.images),
  };
}
