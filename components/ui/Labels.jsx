import React from "react";

const Labels = ({ product }) => {
  const isOutOfStock = !product.available || product.stock === 0;
  const hasOldPrice = product.oldprice && product.oldprice > 0;
  return (
    <div className={`absolute top-4 left-4 flex flex-wrap gap-1`}>
      {isOutOfStock && (
        <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-xl">
          Відсутній
        </span>
      )}
      {hasOldPrice && (
        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-xl">
          Акція
        </span>
      )}
      {product.hitCount > 0 && (
        <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-xl">
          Хіт
        </span>
      )}
    </div>
  );
};

export default Labels;
