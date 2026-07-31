import { readProducts } from "@/lib/data";
import Link from "next/link";
import { slugify } from "@/lib/slugify";

export default function BrandsPage() {
  const products = readProducts();
  const brands = [...new Set(products.map((p) => p.brend).filter(Boolean))];

  if (brands.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">Брендів поки немає</div>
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
          <span className="text-gray-600 font-medium">
            Бренди
          </span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Бренди</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.sort().map((brand) => (
          <Link
            key={brand}
            href={`/brand/${slugify(brand)}`}
            className="border p-4 rounded hover:shadow-lg transition text-center"
          >
            {brand}
          </Link>
        ))}
      </div>
    </div>
  );
}
