"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import PriceFilter from "../product/price/PriceFilter";

function buildProductUrl(product) {
  if (product.fullSlug) {
    return `/katalog/${product.fullSlug}`;
  }
  if (product.categorySlugs && product.categorySlugs.length > 0) {
    return `/katalog/${product.categorySlugs.join("/")}/${product.slug}`;
  }
  return `/katalog/${product.slug}`;
}

export default function CatalogSidebar({
  categories,
  popularProducts,
  priceMin,
  priceMax,
  selectedMinPrice,
  selectedMaxPrice,
}) {
  const [expanded, setExpanded] = useState([]);

  const toggleCategory = (id) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id],
    );
  };

  const buildTree = (items, parentId = null) => {
    return items
      .filter((cat) => cat.parentId === parentId)
      .map((cat) => ({
        ...cat,
        children: buildTree(items, cat.id),
      }));
  };

  const categoryTree = buildTree(categories);

  const renderCategories = (items, level = 0) => {
    const total = items.length;
    return (
      <ul
        className={`space-y-1 text-md leading-none ${level > 0 ? "ml-2 mt-1 text-sm text-blue-800 leading-normal" : ""}`}
      >
        {items.map((cat, index) => {
          const isExpanded = expanded.includes(cat.id);
          const hasChildren = cat.children.length > 0;
          const isLast = index === total - 1;

          const borderClass = level === 0 && !isLast ? "border-b pb-1" : "";

          return (
            <li key={cat.id} className={borderClass}>
              <div className="flex items-center gap-1">
                <Link
                  href={`/katalog/${cat.slug}`}
                  className="hover:text-blue-500 w-full"
                >
                  {cat.name}
                </Link>

                {hasChildren && (
                  <button
                    onClick={() => toggleCategory(cat.id)}
                    className="float-end text-2xl p-2 w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded"
                  >
                    {isExpanded ? "−" : "+"}
                  </button>
                )}
              </div>
              {hasChildren &&
                isExpanded &&
                renderCategories(cat.children, level + 1)}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <aside className="bg-white rounded shadow-sm">
      <div className="mb-6 border rounded-xl px-4 py-3">
        <h4 className="font-heading text-clamp-sm mb-3">Категорії товарів</h4>
        {renderCategories(categoryTree)}
      </div>

      <div className="mb-6 border rounded-xl px-4 px-3 pt-3">
        <h4 className="font-heading text-clamp-sm mb-3">Фільтр за ціною</h4>
        <PriceFilter
          priceMin={priceMin}
          priceMax={priceMax}
          selectedMinPrice={selectedMinPrice}
          selectedMaxPrice={selectedMaxPrice}
        />
      </div>

      <div className="mb-6 border rounded-xl px-4 py-3">
        <h4 className="font-heading text-clamp-sm mb-3">Популярні товари</h4>
        <div className="space-y-0">
          {popularProducts.map((product, index) => {
            const mainImage = product.images?.[0] || "/no-image.jpg";
            const productUrl = buildProductUrl(product);

            return (
              <Link
                href={productUrl}
                key={product.id}
                className={`flex gap-3 items-center hover:bg-gray-50 p-2 ${popularProducts.length - 1 !== index ? "border-b" : ""}`}
              >
                <div className="relative w-16 h-16 flex-shrink-0 bg-gray-100">
                  <Image
                    src={
                      mainImage !== "/no-image.jpg"
                        ? mainImage
                        : "/images/no-image.jpg"
                    }
                    alt={product.name}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium line-clamp-2 hover:text-blue-500 transition">
                    {product.name}
                  </div>
                  <div className="text-sm font-bold text-blue-500">
                    {product.price} ₴
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="w-full flex justify-center mt-3">
          <Link
            href="/katalog/hits"
            className="mx-auto px-2 py-1 text-xs rounded-lg text-white bg-green-500 hover:bg-green-600  transition"
          >
            Всі популярні товари
          </Link>
        </div>
      </div>
    </aside>
  );
}
