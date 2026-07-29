"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";

const ProductLightbox = ({ product, images, selectedIndex, onSelect, onClose }) => {
  const handlePrev = useCallback(() => {
    onSelect(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
  }, [selectedIndex, images, onSelect]);

  const handleNext = useCallback(() => {
    onSelect(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
  }, [selectedIndex, images, onSelect]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, handlePrev, handleNext]);

  const currentImage = images[selectedIndex] || "/no-image.jpg";

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl leading-none"
      >
        ×
      </button>

      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-4 md:left-10 text-white text-4xl leading-none px-3"
        >
          ‹
        </button>
      )}

      <div
        className="relative w-[90vw] h-[80vh] max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={currentImage !== "/no-image.jpg" ? currentImage : "/images/no-image.jpg"}
          alt={product.name}
          fill
          className="object-contain"
        />
      </div>

      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-4 md:right-10 text-white text-4xl leading-none px-3"
        >
          ›
        </button>
      )}

      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm">
          {selectedIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

export default ProductLightbox;