import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'bsness-cart-v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { setItems(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const addItem = (product, qty = 1, selectedSize = product.sizes?.[0] || 'One Size') => {
      setItems((prev) => {
        const existing = prev.find((x) => x.id === product.id && x.selectedSize === selectedSize);
        if (existing) {
          return prev.map((x) => x.id === product.id && x.selectedSize === selectedSize ? { ...x, qty: x.qty + qty } : x);
        }
        return [...prev, {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images?.[0],
          qty,
          selectedSize
        }];
      });
    };

    const removeItem = (id, selectedSize) =>
      setItems((prev) => prev.filter((x) => !(x.id === id && x.selectedSize === selectedSize)));

    const setQty = (id, selectedSize, qty) =>
      setItems((prev) => prev.map((x) => (x.id === id && x.selectedSize === selectedSize ? { ...x, qty: Math.max(1, qty) } : x)));

    const clear = () => setItems([]);

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    return { items, addItem, removeItem, setQty, clear, subtotal };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
