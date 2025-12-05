'use client';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { fetchJSON } from '../lib/api';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';

async function getProducts() {
  return fetchJSON('/mock/products');
}

export default function Page() {
  const { data, isLoading } = useQuery(['products'], getProducts);

  return (
    <main className="p-6">
      <Header />
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight">Fresh & Fast Groceries</h1>
          <Link href="/order/order-mock-001" className="text-sm font-medium text-sky-600">View Mock Order →</Link>
        </div>

        <p className="mt-2 text-slate-600">Delivered to your door — single-city pilot.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading && <div>Loading...</div>}
          {data?.items?.map((p: any) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  );
}
