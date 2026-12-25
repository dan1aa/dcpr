import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/api';
import { formatPrice } from '@/lib/shared';


export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: '0 16px' }}>
      <p><Link href='/'>← Back</Link></p>
      <h1>{product.name}</h1>
      <p>Category: {product.category}</p>
      <p>{product.description}</p>
      <p><strong>{formatPrice(product.priceCents)}</strong></p>
      <p>{product.stock > 0 ? `In stock: ${product.stock}` : 'No items left'}</p>
    </main>
  );
}
