import React from "react";

const ProductDescription = ({ product }) => {
  return (
    <div className="mt-6">
      <div
        dangerouslySetInnerHTML={{ __html: product.description }}
      />
    </div>
  );
};

export default ProductDescription;
