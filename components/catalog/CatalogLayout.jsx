import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";
import CatalogSidebar from "@/components/catalog/CatalogSidebar";
import ProductGrid from "@/components/product/grid/ProductGrid";

function getRandomPopularProducts(allProducts, count = 5) {
  const hitProducts = allProducts.filter((p) => p.hitCount > 0);
  const pool = hitProducts.length >= count ? hitProducts : allProducts;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default function CatalogLayout({
  title,
  breadcrumbs,
  products,
  categories,
  allProducts,
  view,
  priceMin,
  priceMax,
  selectedMinPrice,
  selectedMaxPrice,
}) {
  const popularProducts = getRandomPopularProducts(allProducts, 5);

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />
      <div className="flex flex-col md:flex-row md:items-start gap-6 mt-4">
        <div className="md:w-1/3 lg:w-1/4 md:sticky md:top-24 md:self-start">
          <CatalogSidebar
            categories={categories}
            popularProducts={popularProducts}
            priceMin={priceMin}
            priceMax={priceMax}
            selectedMinPrice={selectedMinPrice}
            selectedMaxPrice={selectedMaxPrice}
          />
        </div>
        <div className="md:w-3/4 lg:w-4/5">
          <h1 className="text-2xl font-heading mb-4">{title}</h1>
          <ProductGrid
            initialProducts={products}
            categories={categories}
            emptyMessage="Товарів поки немає"
            view={view}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </div>
    </div>
  );
}