import { readProducts } from '@/lib/data';
import ProductGrid from '@/components/product/grid/ProductGrid';
import { readCategories } from '@/lib/data';
import { cookies } from 'next/headers';

export default async function HomePage() {
  const products = readProducts();
  const categories = readCategories();
  const featured = products.slice(0, 24);

  const cookieStore = cookies();
  const view = cookieStore.get('productView')?.value || 'grid';

  return (
    <div>
      <h1 className="text-3xl font-heading mb-4">Ласкаво просимо до магазину Мій Малюк!</h1>
      <ProductGrid initialProducts={featured} categories={categories} view={view} />
    </div>
  );
}