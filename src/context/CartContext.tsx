"use client";

import { createContext, useContext, useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number; // ✅ ALWAYS number
  image?: string;
  size?: string;
  qty?: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: CartItem) => void;
  decreaseQty: (id: number, size?: string) => void;
  removeFromCart: (id: number, size?: string) => void;
  clearCart: () => void;
  cartCount: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // ✅ ADD TO CART
  const addToCart = (product: any) => {
  const price =
    typeof product.price === "number"
      ? product.price
      : Number(String(product.price).replace(/[^0-9]/g, "")) || 0;

  setCart((prev) => {
    const existing = prev.find(
      (p) => p.id === product.id && p.size === product.size
    );

    if (existing) {
      return prev.map((p) =>
        p.id === product.id && p.size === product.size
          ? { ...p, qty: (p.qty || 1) + 1 }
          : p
      );
    }

    return [
      ...prev,
      {
        ...product,
        price, // ✅ FORCE NUMBER CLEAN PRICE
        qty: 1,
      },
    ];
  });
};

  // ✅ DECREASE QTY
  const decreaseQty = (id: number, size?: string) => {
    setCart((prev) =>
      prev
        .map((p) =>
          p.id === id && p.size === size
            ? { ...p, qty: (p.qty || 1) - 1 }
            : p
        )
        .filter((p) => (p.qty || 1) > 0)
    );
  };

  // ✅ REMOVE ITEM
  const removeFromCart = (id: number, size?: string) => {
    setCart((prev) =>
      prev.filter((p) => !(p.id === id && p.size === size))
    );
  };

  // ✅ CLEAR CART
  const clearCart = () => setCart([]);

  // ✅ TOTAL ITEMS COUNT
  const cartCount = cart.reduce(
    (total, item) => total + (item.qty || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQty,
        removeFromCart,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};