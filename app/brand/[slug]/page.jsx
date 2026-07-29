import { readProducts, readCategories } from '@/lib/data';
import ProductGrid from '@/components/product/grid/ProductGrid';

export default async function BrandPage({ params }) {
  const { slug } = params;
  const products = readProducts();
  const categories = readCategories();

  const brandName = decodeURIComponent(slug.replace(/-/g, ' '));
  const filtered = products.filter(p =>
    p.brend.toLowerCase() === brandName.toLowerCase()
  );

  if (filtered.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-heading my-4">Бренд: {brandName}</h1>
        <ProductGrid
          initialProducts={[]}
          categories={categories}
          emptyMessage="Товарів цього бренду поки немає"
        />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-heading my-4">Товари бренду: {brandName}</h1>
      <ProductGrid
        initialProducts={filtered}
        categories={categories}
        loading={false}
        emptyMessage="Товарів цього бренду поки немає"
      />
    </div>
  );
}