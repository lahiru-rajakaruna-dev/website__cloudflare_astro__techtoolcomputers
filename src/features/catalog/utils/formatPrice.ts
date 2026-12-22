export function formatPrice(amount: number | null): string {
  return amount === null ? "Ask for price" : `Rs. ${amount.toLocaleString("en-LK")}`;
}
