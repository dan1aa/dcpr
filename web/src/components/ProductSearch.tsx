'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { formatPrice, type Product } from '@/lib/shared';

const BROWSER_API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export default function ProductSearch({ initial }: { initial: Product[] }) {
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Product[]>(initial);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (q === '') {
      setItems(initial);
      setError(null);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch(`${BROWSER_API}/products?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((data: Product[]) => { setItems(data); setError(null); })
        .catch((e) => { if (e.name !== 'AbortError') setError(String(e.message)); });
    }, 300);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [q, initial]);

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder='Search by name'
        style={{ padding: 8, width: '100%', marginBottom: 16 }}
      />
      {error && <p style={{ color: 'crimson' }}>Search error: {error}</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((p) => (
          <li key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid #ddd' }}>
            <Link href={`/products/${p.id}`}><strong>{p.name}</strong></Link>
            <div>{p.category} · {formatPrice(p.priceCents)} · {p.stock > 0 ? `in stock: ${p.stock}` : '0 items left'}</div>
          </li>
        ))}
        {items.length === 0 && <li>Нічого не знайдено</li>}
      </ul>
    </div>
  );
}
