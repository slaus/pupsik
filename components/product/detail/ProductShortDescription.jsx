import React from "react";

const ProductShortDescription = ({ product }) => {
  return (
    <div className="mt-6">
      <h2 className="font-heading text-lg">Короткий опис</h2>
      <div
        dangerouslySetInnerHTML={{ __html: product.description }}
        className="line-clamp-4"
      />
    </div>
  );
};

export default ProductShortDescription;
