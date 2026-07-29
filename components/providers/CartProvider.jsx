'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useToast } from '@/hooks/useToast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem('cart');
    if (stored) setCart(JSON.parse(stored));
    setIsLoaded(true);
  }, []);

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('storage'));
  };

  const addToCart = (product, quantity) => {
    const existing = cart.find(item => item.id === product.id);
    let updatedCart;
    if (existing) {
      const newQty = existing.quantity + quantity;
      if (newQty > product.stock) return;
      updatedCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: newQty } : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity }];
    }
    updateCart(updatedCart);
    addToast(`${product.name} додано до кошика`, 'success');
  };

  const removeFromCart = (id) => {
    const product = cart.find(item => item.id === id);
    updateCart(cart.filter(item => item.id !== id));
    if (product) {
      addToast(`${product.name} видалено з кошика`, 'error');
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    const product = cart.find(item => item.id === id);
    if (product && quantity <= product.stock) {
      updateCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
      if (quantity < product.quantity) {
        addToast(`${product.name} видалено з кошика`, 'error');
      } else {
        addToast(`${product.name} додано до кошика`, 'success');
      }
    }
  };

  const clearCart = () => updateCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}