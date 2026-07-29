'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductGrid from '@/components/product/grid/ProductGrid';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      if (q) {
        const res = await fetch(`/api/products?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setProducts(data);
      }
      const catRes = await fetch('/api/categories');
      const catData = await catRes.json();
      setCategories(catData);
      setLoading(false);
    };
    fetchData();
  }, [q]);

  return (
    <div>
      <h1 className="text-2xl font-heading mb-4">Результати пошуку: {q}</h1>
      <ProductGrid 
        initialProducts={products} 
        categories={categories} 
        loading={loading}
        emptyMessage="Нічого не знайдено"
      />
    </div>
  );
}