"use client";

import { useCart } from "@/hooks/useCart";
import Link from "next/link";
import ShopingCart from "@/components/cart/ShopingCart";

export default function CartPage() {
  const { cart, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-heading">Кошик порожній</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          Продовжити покупки
        </Link>
      </div>
    );
  }

  return (
    <div>
      <nav className="text-sm text-gray-600 mb-4">
        <span>
          <Link className="hover:text-blue-500" href="/">
            Головна
          </Link>
        </span>
        <span>
          {" "}
          / <span className="text-gray-600 font-medium">Кошик з товарами</span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Кошик з товарами</h1>
      <div className="hidden sm:flex items-center gap-4 py-3 mb-3 bg-gray-200">
        <div className="flex items-center flex-1 px-4">Товар</div>
        <div className="flex items-center px-4">Ціна</div>
        <div className="flex items-center px-2">К-ть</div>
        <div className="flex items-center px-2">Дія</div>
      </div>

      <ShopingCart editable />

      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5">
        <button
          onClick={clearCart}
          className="px-6 py-3 bg-red-500 rounded-xl text-white hover:bg-red-700 text-sm"
        >
          Очистити кошик
        </button>
        <Link
          href="/checkout"
          className="px-6 py-3 sm:mr-auto bg-green-600 text-white rounded-xl hover:bg-green-700 text-sm text-center"
        >
          Оформити замовлення
        </Link>
      </div>
    </div>
  );
}