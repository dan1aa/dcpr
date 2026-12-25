import { getProducts } from '@/lib/api';
import ProductSearch from '@/components/ProductSearch';


export default async function HomePage() {
  const products = await getProducts();
  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: '0 16px' }}>
      <h1>Каталог</h1>
      <ProductSearch initial={products} />
    </main>
  );
}
