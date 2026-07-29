import { readProducts, readCategories } from '@/lib/data';
import ProductGrid from '@/components/product/ProductGrid';
import { cookies } from 'next/headers';

export default function ActionsPage() {
  const products = readProducts();
  const categories = readCategories();
  const actions = products.filter(p => p.oldprice && p.oldprice > 0);
  const cookieStore = cookies();
  const view = cookieStore.get('productView')?.value || 'grid';

  return (
    <div>
      <h1 className="text-2xl font-heading my-4">Акційні товари</h1>
      <ProductGrid
        initialProducts={actions}
        categories={categories}
        loading={false}
        emptyMessage="Акційних товарів наразі немає"
        view={view}
      />
    </div>
  );
}