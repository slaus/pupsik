import { readCategories, readProducts } from "@/lib/data";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { getCategoryPath, getChildIds, buildCategoriesMap } from "@/lib/categoryUtils";
import CatalogLayout from "@/components/catalog/CatalogLayout";
import ProductDetail from "@/components/product/detail/ProductDetail";

export default async function CatalogPage({ params, searchParams }) {
  const { slug } = params;
  const categories = readCategories();
  let products = readProducts();
  const cookieStore = cookies();
  const view = cookieStore.get("productView")?.value || "grid";

  const categoriesMap = buildCategoriesMap(categories);

  const minPrice = searchParams.minPrice
    ? parseFloat(searchParams.minPrice)
    : null;
  const maxPrice = searchParams.maxPrice
    ? parseFloat(searchParams.maxPrice)
    : null;

  if (!slug || slug.length === 0) {
    const breadcrumbItems = [
      { name: "Головна", url: "/" },
      { name: "Каталог", url: "" },
    ];
    const productsWithPath = products.map((p) => ({
      ...p,
      categorySlugs: getCategoryPath(p.categoryId, categoriesMap), // передаємо Map
    }));
    return (
      <CatalogLayout
        title="Всі товари"
        breadcrumbs={breadcrumbItems}
        products={productsWithPath}
        categories={categories}
        allProducts={products}
        view={view}
        priceMin={null}
        priceMax={null}
        selectedMinPrice={minPrice}
        selectedMaxPrice={maxPrice}
      />
    );
  }

  const lastSlug = slug[slug.length - 1];

  const product = products.find((p) => p.slug === lastSlug);
  if (product) {
    const breadcrumbItems = [{ name: "Головна", url: "/" }];
    const categoryPath = getCategoryPath(product.categoryId, categoriesMap);
    let currentSlug = "";
    for (const catSlug of categoryPath) {
      const cat = categories.find((c) => c.slug === catSlug);
      if (cat) {
        currentSlug += "/" + catSlug;
        breadcrumbItems.push({
          name: cat.name,
          url: `/katalog${currentSlug}`,
        });
      }
    }
    breadcrumbItems.push({ name: product.name, url: "" });

    return (
      <ProductDetail
        product={product}
        breadcrumbs={breadcrumbItems}
        categories={categories}
      />
    );
  }

  const category = categories.find((cat) => cat.slug === lastSlug);
  if (!category) {
    notFound();
  }

  const breadcrumbItems = [{ name: "Головна", url: "/" }];
  const categoryPath = getCategoryPath(category.id, categoriesMap);
  let currentSlug = "";
  for (const catSlug of categoryPath) {
    const cat = categories.find((c) => c.slug === catSlug);
    if (cat) {
      currentSlug += "/" + catSlug;
      breadcrumbItems.push({
        name: cat.name,
        url: `/katalog${currentSlug}`,
      });
    }
  }

  const childIds = getChildIds(category.id, categories);
  const categoryIds = [category.id, ...childIds];
  const filtered = products.filter((p) => categoryIds.includes(p.categoryId));

  const prices = filtered.map((p) => p.price);
  const categoryMinPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const categoryMaxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  let visibleProducts = filtered;
  if (minPrice !== null) {
    visibleProducts = visibleProducts.filter((p) => p.price >= minPrice);
  }
  if (maxPrice !== null) {
    visibleProducts = visibleProducts.filter((p) => p.price <= maxPrice);
  }

  const productsWithPath = visibleProducts.map((p) => ({
    ...p,
    categorySlugs: getCategoryPath(p.categoryId, categoriesMap),
  }));

  return (
    <CatalogLayout
      title={category.name}
      breadcrumbs={breadcrumbItems}
      products={productsWithPath}
      categories={categories}
      allProducts={products}
      view={view}
      priceMin={categoryMinPrice}
      priceMax={categoryMaxPrice}
      selectedMinPrice={minPrice}
      selectedMaxPrice={maxPrice}
    />
  );
}