export type Product = {
  uid: string;
  title: string;
  category: string | null;
  brand: string | null;
  condition: string | null;
  isAvailable: boolean;
  price: number | null;
  warrantyMonths: number | null;
  delivery: string | null;
  imageUrl: string | null;
};
