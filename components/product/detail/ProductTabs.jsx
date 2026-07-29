"use client";

import React, { useState } from "react";
import ProductDetailParam from "./ProductParams";
import ProductDetailDesc from "./ProductDescription";

const ProductTabs = ({ product }) => {
  const tabs = ["description", "params"];

  const [tab, setTab] = useState("description");

  return (
    <div className="border w-full mt-6 rounded-xl bg-gray-100 py-5 px-20">
      <div className="w-full flex gap-10 align-center justify-center">
        <button
          onClick={() => setTab("description")}
          className={`font-heading text-lg font-bold text-lg px-3 pt-3 pb-1 border-b-2 ${tab === 'description' ? 'border-blue-500' : 'border-transparent'}`}
        >
          Опис
        </button>
        <button
          onClick={() => setTab("params")}
          className={`font-heading text-lg font-bold text-lg px-3 pt-3 pb-1 border-b-2 ${tab === 'params' ? 'border-blue-500' : 'border-transparent'}`}
        >
          Характеристики
        </button>
      </div>
      {tab === "description" && <ProductDetailDesc product={product} />}
      {tab === "params" && <ProductDetailParam product={product} />}
    </div>
  );
};

export default ProductTabs;
