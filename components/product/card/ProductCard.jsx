"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { formatPrice, stripHtml } from "@/lib/utils";
import Labels from "@/components/ui/Labels";

export default function ProductCard({
  product,
  view = "grid",
  priority = false,
}) {
  
  const { addToCart } = useCart();
  const [supportsHover, setSupportsHover] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hasHoveredOnce, setHasHoveredOnce] = useState(false);

  const isOutOfStock = !product.available || product.stock === 0;
  const hasOldPrice = product.oldprice && product.oldprice > 0;
  const mainImage = product.images?.[0] || "/no-image.jpg";
  const mainImageHover = product.images?.[1] || null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setSupportsHover(mediaQuery.matches);

    const handleChange = (e) => {
      setSupportsHover(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, 1);
    }
  };

  const handleMouseEnter = () => {
    if (!supportsHover || !mainImageHover) return;
    if (!hasHoveredOnce) {
      setHasHoveredOnce(true);
    }
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    if (!supportsHover) return;
    setIsHovering(false);
  };

  const plainDescription = product.description
    ? stripHtml(product.description)
    : "";
  const shortDescription = plainDescription
    ? plainDescription.slice(0, 320) +
      (plainDescription.length > 320 ? "..." : "")
    : "";

  const rating = product.rating || 0;
  const stars =
    "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));

  let productUrl;

  if (product.fullSlug) {
    productUrl = `/katalog/${product.fullSlug}`;
  } else if (product.categorySlugs && product.categorySlugs.length > 0) {
    productUrl = `/katalog/${product.categorySlugs.join("/")}/${product.slug}`;
  } else {
    productUrl = `/katalog/${product.slug}`;
  }

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`overflow-hidden relative ${
        view === "list"
          ? "flex flex-row gap-4 mb-4"
          : "flex flex-col transition border rounded-xl"
      }`}
    >
      <Link
        href={productUrl}
        className={view === "list" ? "w-1/4 flex-shrink-0" : "w-full"}
      >
        <div
          className={`overflow-hidden relative aspect-square flex items-center justify-center ${view === "list" ? "border rounded-xl p-3" : ""}`}
        >
          <div
            className={`relative overflow-hidden rounded-lg ${view === "list" ? "w-full h-full" : "w-4/5 h-4/5 p-5"}`}
          >
            <Image
              src={
                mainImage !== "/no-image.jpg"
                  ? mainImage
                  : "/images/no-image.jpg"
              }
              alt={product.name}
              fill
              priority={priority}
              loading={priority ? undefined : "lazy"}
              className={`object-contain transition-opacity duration-300 ease-in-out ${
                isHovering && mainImageHover ? "opacity-0" : "opacity-100"
              }`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {supportsHover && mainImageHover && hasHoveredOnce && (
              <Image
                src={mainImageHover}
                alt={product.name}
                fill
                loading="lazy"
                className={`object-contain transition-opacity duration-500 ease-in-out absolute inset-0 ${
                  isHovering ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            )}
          </div>
        </div>
      </Link>

      <div
        className={`flex-1 px-5 ${view === "list" ? "flex flex-col justify-between py-2" : "py-4"}`}
      >
        <div>
          <Link href={productUrl}>
            <h3
              className={`font-medium line-clamp-2 hover:text-blue-600 font-body ${view === "list" ? "text-xl" : "text-md"}`}
            >
              {product.name}
            </h3>
          </Link>

          {view === "list" && rating > 0 && (
            <div className="text-yellow-500 text-sm mt-1">
              {stars}{" "}
              <span className="text-gray-400 text-xs">
                ({product.reviewCount || 0})
              </span>
            </div>
          )}

          {view === "list" && product.description && (
            <p className="text-gray-600 text-sm mt-2 line-clamp-3">
              {shortDescription}
            </p>
          )}
        </div>

        <div
          className={`mt-3 flex flex-wrap gap-2 ${view === "list" ? "flex-col mt-4 items-start" : "items-center justify-between"}`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-xl font-bold ${
                hasOldPrice
                  ? "text-green-600"
                  : isOutOfStock
                    ? "text-gray-400"
                    : "text-blue-600"
              }`}
            >
              {formatPrice(product.price)} ₴
            </span>
            {hasOldPrice && (
              <span className="text-sm font-bold text-gray-400 mt-1">
                {formatPrice(product.oldprice)} ₴
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`text-sm font-medium transition rounded-xl ${
              isOutOfStock
                ? "bg-white text-gray-500 cursor-not-allowed px-0 py-2"
                : view === "list"
                  ? "flex items-center justify-center gap-3 bg-blue-600 text-white hover:bg-blue-700 px-4 py-2"
                  : "bg-white hover:bg-gray-200 px-4 py-2"
            }`}
          >
            {isOutOfStock ? (
              <span>Очикуємо</span>
            ) : view === "list" ? (
              <>
                <img src="/images/shoppingcartwhite.svg" alt="Купити" /> Додати
                до кошика
              </>
            ) : (
              <img src="/images/shoppingcartalt.svg" alt="Купити" />
            )}
          </button>
        </div>
      </div>

      <Labels product={product} />
    </div>
  );
}
