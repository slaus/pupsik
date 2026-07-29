"use client";

import React from "react";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import Labels from "@/components/ui/Labels";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";

function getProductHref(item) {
  if (item.fullSlug) {
    return `/katalog/${item.fullSlug}`;
  }
  if (item.categorySlugs && item.categorySlugs.length > 0) {
    return `/katalog/${item.categorySlugs.join("/")}/${item.slug}`;
  }
  return `/katalog/${item.slug}`;
}

const ShopingCart = ({ editable = true }) => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <>
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 border-b pb-4 relative"
          >
            <div className="flex items-center gap-3 sm:contents">
              <div className="relative w-20 h-20 flex-shrink-0">
                <Image
                  src={
                    item.images[0] !== "/no-image.jpg"
                      ? item.images[0]
                      : "/images/no-image.jpg"
                  }
                  alt={item.name}
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
              <div className="flex flex-1 sm:hidden flex-col gap-1">
                {editable ? (
                  <Link
                    href={getProductHref(item)}
                    className="text-sm hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <div className="text-sm">{item.name}</div>
                )}
                <div className="flex flex-col gap-0">
                  <span
                    className={`text-lg font-bold ${
                      item.oldprice ? "text-green-600" : "text-gray-700"
                    }`}
                  >
                    {formatPrice(item.price)} ₴
                  </span>
                  {item.oldprice && (
                    <span className="text-xs font-bold text-gray-400 -mt-1">
                      {formatPrice(item.oldprice)} ₴
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center flex-1">
              {editable ? (
                <Link
                  href={getProductHref(item)}
                  className="hover:text-blue-600"
                >
                  {item.name}
                </Link>
              ) : (
                <div className="text-sm">{item.name}</div>
              )}
            </div>
            <div className="hidden sm:flex items-center">
              <div className="flex flex-col gap-0">
                <span
                  className={`${editable ? "text-xl" : "text-lg"} font-bold ${
                    item.oldprice ? "text-green-600" : "text-gray-700"
                  }`}
                >
                  {formatPrice(item.price)} ₴
                </span>
                {item.oldprice && (
                  <span className={`${editable ? "text-md" : "text-sm"} font-bold text-gray-400 -mt-1`}>
                    {formatPrice(item.oldprice)} ₴
                  </span>
                )}
              </div>
            </div>

            {editable && (
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <input
                  type="number"
                  min="1"
                  max={item.stock}
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, Number(e.target.value))
                  }
                  className="w-16 border rounded px-2 py-1 text-center"
                />
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 px-1"
                >
                  ✕
                </button>
              </div>
            )}
            <Labels product={item} left="0" top="0" />
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-end items-center gap-5">
        <div className="font-bold">
          <span className={editable ? "text-md" : "text-sm"}>Всього: </span>
          <span className={editable ? "text-xl" : "text-lg"}>
            {formatPrice(totalPrice)} ₴
          </span>
        </div>
      </div>
    </>
  );
};

export default ShopingCart;