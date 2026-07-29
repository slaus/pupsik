"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    if (quantity > 0 && quantity <= product.stock) {
      addToCart(product, quantity);
    }
  };

  return (
    <div className="mt-6">
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          max={product.stock}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-16 border rounded-xl px-2 py-2 text-center"
        />
        <button
          onClick={handleAdd}
          disabled={!product.available || product.stock === 0}
          className="text-sm font-medium transition rounded-xl flex items-center justify-center gap-3 bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 disabled:opacity-50"
        >
          <img src="/images/shoppingcartwhite.svg" alt="Додати до кошика" />
          Додати до кошика
        </button>
      </div>
    </div>
  );
}
