import React from "react";
import { formatPrice } from "@/lib/utils";

const ProductPrice = ({ product }) => {
  return (
    <div className="mt-4 flex items-center gap-4">
      <span
        className={`text-3xl font-bold ${
          product.oldprice ? "text-green-600" : "text-blue-600"
        }`}
      >
        {formatPrice(product.price)} ₴
      </span>
      {product.oldprice && (
        <span className="text-lg font-bold text-gray-400 mt-1">
          {formatPrice(product.oldprice)} ₴
        </span>
      )}
    </div>
  );
};

export default ProductPrice;
