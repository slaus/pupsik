import React from "react";
import AddToCartButton from "@/components/ui/AddToCartButton";
import ProductDetailPrice from "./ProductPrice";
import ProductDetailShortDesc from "./ProductShortDescription";
import ProductDetailInfo from "./ProductInfo";
import ProductDetailPay from "./ProductPay";
import ProductRating from "../rating/ProductRating";

const ProductSummary = ({ product }) => {
  const typeParam = product.params["Тип"];
  const subcategory = typeParam ? typeParam.value : null;

  return (
    <div>
      <h1 className="text-2xl font-heading">{product.name}</h1>

      <ProductDetailPrice product={product} />
      <ProductRating rating={5} reviews={14} />
      <ProductDetailShortDesc product={product} />

      {product.available && product.stock > 0 && (
        <AddToCartButton product={product} />
      )}

      <ProductDetailInfo product={product} subcategory={subcategory} />
      <ProductDetailPay />
    </div>
  );
};

export default ProductSummary;
