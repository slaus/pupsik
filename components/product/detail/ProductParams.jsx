import React from "react";

const ProductParams = ({ product }) => {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-2 text-md">
        {Object.entries(product.params).map(([key, { value, unit }]) => (
          <>
            <span key={key} className="py-1 font-medium">
              {key}
            </span>
            <span className="text-blue-500">
              {value} {unit}
            </span>
          </>
        ))}
      </div>
    </div>
  );
};

export default ProductParams;
