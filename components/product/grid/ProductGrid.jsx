"use client";

import { useState, useEffect, useRef } from "react";
import ProductCard from "../card/ProductCard";
import ProductGridSkeleton from "./ProductGridSkeleton";
import Pagination from "../pagination/Pagination";
import GridToolbar from "./GridToolbar";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import { getCategoryFullSlug } from "@/lib/categoryUtils";
import { setCookie, getCookie } from "@/lib/cookies";
import TotalItems from "./TotalItems";

export default function ProductGrid({
  initialProducts,
  categories,
  loading = false,
  emptyMessage = "Товарів у цій категорії поки немає",
  view: initialView = "grid",
  columns = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
}) {
  const [view, setView] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = getCookie("productView");
      if (saved === "grid" || saved === "list") return saved;
    }
    return initialView;
  });

  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef(null);
  const isFirstPageRender = useRef(true);

  useEffect(() => {
    setCookie("productView", view);
  }, [view]);

  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, initialProducts]);

  useEffect(() => {
    if (isFirstPageRender.current) {
      isFirstPageRender.current = false;
      return;
    }
    if (gridTopRef.current) {
      const yOffset = -250;
      const y =
        gridTopRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, [currentPage]);

  const productsWithFullPath = (initialProducts || []).map((product) => {
    if (product.fullSlug) {
      return product;
    }
    let categorySlugs = product.categorySlugs;
    if (!categorySlugs || categorySlugs.length === 0) {
      if (product.categoryId && categories && categories.length > 0) {
        const fullSlug = getCategoryFullSlug(product.categoryId, categories);
        categorySlugs = fullSlug ? fullSlug.split("/") : [];
      } else {
        categorySlugs = [];
      }
    }
    return {
      ...product,
      categorySlugs,
      fullSlug:
        categorySlugs.length > 0
          ? categorySlugs.join("/") + "/" + product.slug
          : product.slug,
    };
  });

  const sortedProducts = [...productsWithFullPath];
  if (sortBy === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "oldprice") {
    sortedProducts.sort((a, b) => {
      const aHasOld = a.oldprice && a.oldprice > 0;
      const bHasOld = b.oldprice && b.oldprice > 0;
      if (aHasOld && !bHasOld) return -1;
      if (!aHasOld && bHasOld) return 1;
      return 0;
    });
  } else if (sortBy === "hits") {
    sortedProducts.sort((a, b) => {
      const aHit = a.hitCount && a.hitCount > 0;
      const bHit = b.hitCount && b.hitCount > 0;
      if (aHit && !bHit) return -1;
      if (!aHit && bHit) return 1;
      return 0;
    });
  } else if (sortBy === "in-stock") {
    sortedProducts.sort((a, b) => {
      const aInStock = a.stock > 0 && a.available === true;
      const bInStock = b.stock > 0 && b.available === true;
      if (aInStock && !bInStock) return -1;
      if (!aInStock && bInStock) return 1;
      return 0;
    });
  }

  const totalItems = sortedProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const displayedProducts = sortedProducts.slice(startIndex, endIndex);

  if (loading) {
    return (
      <div>
        <GridToolbar
          view={view}
          onViewChange={setView}
          sortBy={sortBy}
          onSortChange={setSortBy}
          categories={categories}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={endIndex}
          disabled
        />
        <ProductGridSkeleton view={view} />
      </div>
    );
  }

  if (!sortedProducts || sortedProducts.length === 0) {
    return (
      <div>
        <GridToolbar
          view={view}
          onViewChange={setView}
          sortBy={sortBy}
          onSortChange={setSortBy}
          categories={categories}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={endIndex}
        />
        <div className="text-center py-12 text-gray-500 text-lg">
          {emptyMessage}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div ref={gridTopRef} />
      <GridToolbar
        view={view}
        onViewChange={setView}
        sortBy={sortBy}
        onSortChange={setSortBy}
        categories={categories}
        totalItems={totalItems}
        startIndex={startIndex}
        endIndex={endIndex}
      />

      <div
        className={`grid ${view === "grid" ? columns : "grid-cols-1"} gap-4`}
      >
        {displayedProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            view={view}
            priority={index < 8}
          />
        ))}
      </div>

      <Pagination
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={safePage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}