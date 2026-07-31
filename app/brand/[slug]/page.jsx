import { readProducts, readCategories } from "@/lib/data";
import ProductGrid from "@/components/product/grid/ProductGrid";
import Link from "next/link";

export default async function BrandPage({ params }) {
  const { slug } = params;
  const products = readProducts();
  const categories = readCategories();

  const brandName = decodeURIComponent(slug.replace(/-/g, " "));
  const filtered = products.filter(
    (p) => p.brend.toLowerCase() === brandName.toLowerCase(),
  );

  if (filtered.length === 0) {
    return (
      <div>
        <nav className="text-sm text-gray-600 mb-4">
          <span>
            <Link className="hover:text-blue-500" href="/">
              Головна
            </Link>
          </span>
          <span>
            {" "}
            /{" "}
            <Link className="hover:text-blue-500" href="/brands">
              Бренди
            </Link>
          </span>
          <span>
            {" "}
            /{" "}
            <span className="text-gray-600 font-medium">
              <span className="capitalize">{brandName}</span>
            </span>
          </span>
        </nav>
        <h1 className="text-3xl font-heading mb-4">
          Товари бренду: <span className="capitalize">{brandName}</span>
        </h1>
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
      <nav className="text-sm text-gray-600 mb-4">
        <span>
          <Link className="hover:text-blue-500" href="/">
            Головна
          </Link>
        </span>
        <span>
          {" "}
          /{" "}
          <Link className="hover:text-blue-500" href="/brands">
            Бренди
          </Link>
        </span>
        <span>
          {" "}
          /{" "}
          <span className="text-gray-600 font-medium">
            <span className="capitalize">{brandName}</span>
          </span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">
        Товари бренду: <span className="capitalize">{brandName}</span>
      </h1>
      <ProductGrid
        initialProducts={filtered}
        categories={categories}
        loading={false}
        emptyMessage="Товарів цього бренду поки немає"
      />
    </div>
  );
}
