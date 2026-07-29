'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CartIcon() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, []);

  return (
    <Link href="/cart" className="relative">
      <span className="w-4 h-4">
        <img src="/images/shoppingcart.svg" alt="Cart" />
      </span>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-orange-300 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}