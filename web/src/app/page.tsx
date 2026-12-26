import ProductsList from '@/components/ProductsList';
import { Suspense } from 'react';


export default async function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: '0 16px' }}>
      <h1>Catalogue</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <ProductsList />
      </Suspense>
    </main>
  );
}
