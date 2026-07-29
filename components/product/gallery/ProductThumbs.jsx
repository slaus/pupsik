"use client";

import React from "react";
import Image from "next/image";

const ProductThumbs = ({ product, images, selectedIndex, onSelect }) => {
  if (!images || images.length <= 1) return null;

  return (
    <div className="flex gap-4 mt-2 flex-wrap">
      {images.map((img, idx) => (
        <button
          type="button"
          key={idx}
          onClick={() => onSelect(idx)}
          className={`block relative aspect-square w-[23%] flex-shrink-0 border rounded-xl overflow-hidden hover:border-blue-300 transition ${
            selectedIndex === idx ? "border-blue-600 border-1" : ""
          }`}
        >
          <Image
            src={img}
            alt={`${product.name} ${idx + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </button>
      ))}
    </div>
  );
};

export default ProductThumbs;