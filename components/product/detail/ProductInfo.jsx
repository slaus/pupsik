import React from "react";
import Link from "next/link";
import { slugify } from "@/lib/slugify";

const ProductInfo = ({ product, subcategory }) => {
  return (
    <div className="grid grid-cols-2 mt-6 border rounded-xl p-4">
      <div className="mt-1 text-sm text-gray-600">
        <span className="font-bold">Бренд: </span>
        <Link
          href={`/brand/${slugify(product.brend)}`}
          className="text-blue-500 hover:underline"
        >
          {product.brend}
        </Link>
      </div>
      <div className="mt-1 text-sm text-gray-600">
        <span className="font-bold">Артикул: </span>
        <span className="text-blue-500">{product.vendorCode}</span>
      </div>

      {subcategory && (
        <div className="mt-1 text-sm text-gray-600">
          <span className="font-bold">Тип: </span>
          <Link
            href={`/katalog/${slugify(subcategory)}`}
            className="text-blue-500 hover:underline"
          >
            {subcategory}
          </Link>
        </div>
      )}

      <div className="mt-1 text-sm text-gray-600">
        <span className="font-bold">В наявності: </span>
        {product.available && product.stock > 0 ? (
          <span className="text-blue-500">{product.stock} шт.</span>
        ) : (
          <span className="text-red-600">немає</span>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;
