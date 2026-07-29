import { readProducts, readCategories } from '@/lib/data';
import ProductGrid from '@/components/product/grid/ProductGrid';
import { cookies } from 'next/headers';

export default function HitsPage() {
  const products = readProducts();
  const categories = readCategories();
  const cookieStore = cookies();
  const view = cookieStore.get('productView')?.value || 'grid';

  const hitProducts = products
    .filter((p) => p.hitCount > 0)
    .sort((a, b) => b.hitCount - a.hitCount);

  return (
    <div>
      <h1 className="text-2xl font-heading my-4">Хіти продажу</h1>
      <ProductGrid
        initialProducts={hitProducts}
        categories={categories}
        loading={false}
        emptyMessage="Хітів продажу поки немає"
        view={view}
      />
    </div>
  );
}