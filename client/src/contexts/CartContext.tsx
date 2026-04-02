// CartContext - Gerenciamento do carrinho de compras
// Design: "Urgência Vibrante" - feedback imediato em todas as ações

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { CartItem, Product, calculateTotal, calculatePixTotal, getShippingCost } from "@/lib/data";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, flavor: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  pixTotal: number;
  shippingCost: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persistir carrinho no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product: Product, flavor: string) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.flavor === flavor);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.flavor === flavor
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, flavor, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev =>
      prev.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const total = calculateTotal(items);
  const pixTotal = calculatePixTotal(total);
  const shippingCost = getShippingCost(total);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQuantity, clearCart,
      total, pixTotal, shippingCost, itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
