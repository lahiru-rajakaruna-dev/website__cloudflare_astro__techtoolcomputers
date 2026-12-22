import Icon from "@/components/ui/Icon";

const THUMBNAIL_WIDTH = "480";

/** Asks Prismic's image service for a small version */
function toThumbnailUrl(imageUrl: string): string {
  const url = new URL(imageUrl);
  url.searchParams.set("w", THUMBNAIL_WIDTH);
  return url.toString();
}

type ProductImageProps = {
  imageUrl: string | null;
  category: string | null;
};

export default function ProductImage({ imageUrl, category }: ProductImageProps) {
  if (!imageUrl) {
    return <Icon name={category ?? ""} className="size-14 text-gray-400" />;
  }

  return (
    <img
      src={toThumbnailUrl(imageUrl)}
      alt=""
      loading="lazy"
      className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
    />
  );
}
