import { WHATSAPP_NUMBER } from "@/config/shop";
import { formatPrice } from "@/features/catalog/utils/formatPrice";
import type { CartLine } from "./buildCartLines";

/** Opens a chat with the shop, with `message` already typed in */
export function buildWhatsAppChatLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function describeLine({ product, quantity }: CartLine, position: number, siteOrigin: string): string {
  const linePrice = product.price === null ? null : product.price * quantity;
  return [
    `${position}. ${product.title} x${quantity} - ${formatPrice(linePrice)}`,
    `${siteOrigin}/products/${product.uid}`,
  ].join("\n");
}

export function buildWhatsAppLink(lines: CartLine[], estimatedTotal: number, siteOrigin: string): string {
  const message = [
    "Hello, I'd like to order:",
    ...lines.map((line, index) => describeLine(line, index + 1, siteOrigin)),
    `Estimated total: ${formatPrice(estimatedTotal)}`,
    "Please confirm price and availability.",
  ].join("\n\n");

  return buildWhatsAppChatLink(message);
}
