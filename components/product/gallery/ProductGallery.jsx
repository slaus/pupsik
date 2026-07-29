"use client";

import React, { useState } from "react";
import ProductGalleryThumbs from "./ProductThumbs";
import ProductGalleryBigImage from "./ProductBigImage";
import ProductLightbox from "./ProductLightbox";
import Labels from "@/components/ui/Labels";

const ProductGallery = ({ product }) => {
  const isOutOfStock = !product.available || product.stock === 0;
  const hasOldPrice = product.oldprice && product.oldprice > 0;
  const images =
    product.images && product.images.length > 0
      ? product.images
      : ["/no-image.jpg"];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleSelect = (idx) => {
    setSelectedIndex(idx);
  };

  const handleOpenLightbox = () => {
    if (images[selectedIndex] === "/no-image.jpg") return;
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <div className="flex gap-4 flex-col w-full relative">
      <ProductGalleryBigImage
        product={product}
        images={images}
        selectedIndex={selectedIndex}
        onExpand={handleOpenLightbox}
        priority
      />
      <ProductGalleryThumbs
        product={product}
        images={images}
        selectedIndex={selectedIndex}
        onSelect={handleSelect}
      />
      {lightboxOpen && (
        <ProductLightbox
          product={product}
          images={images}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
          onClose={handleCloseLightbox}
        />
      )}

      <Labels product={product} />
    </div>
  );
};

export default ProductGallery;