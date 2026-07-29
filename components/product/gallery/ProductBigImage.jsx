"use client";

import React from "react";
import Image from "next/image";

const ProductBigImage = ({
  product,
  images,
  selectedIndex,
  onExpand,
  priority = false,
}) => {
  const mainImage = images?.[selectedIndex] || "/no-image.jpg";

  return (
    <button
      type="button"
      onClick={onExpand}
      className={`flex flex-1 relative aspect-square border rounded-xl overflow-hidden transition w-full ${mainImage !== "/no-image.jpg" ? "hover:border-blue-300" : "cursor-auto"}`}
    >
      <Image
        src={mainImage !== "/no-image.jpg" ? mainImage : "/images/no-image.jpg"}
        alt={product.name}
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
      />
      {mainImage !== "/no-image.jpg" && (
        <img
          src="/images/expand.svg"
          alt="Magnification"
          className="absolute right-10 top-10"
        />
      )}
    </button>
  );
};

export default ProductBigImage;