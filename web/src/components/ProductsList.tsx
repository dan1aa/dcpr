import { getProducts } from "@/lib/api";
import ProductSearch from "./ProductSearch";

export default async function ProductsList() {
  const products = await getProducts();
  return <ProductSearch initial={products} />
}
