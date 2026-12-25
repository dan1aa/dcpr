export type Product = {
  id: number;
  name: string;
  description: string;
  priceCents: number;
  stock: number;
  category: string;
};

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH' }).format(cents / 100);
