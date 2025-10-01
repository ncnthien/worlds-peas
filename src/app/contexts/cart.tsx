'use client';

import { createContext, useState, useEffect } from "react";
import { Cart } from "@/app/shared/types/cart";

const addToCart = async (productId: number) => {
  return fetch(`http://localhost:3000/api/cart/${productId}`, { method: "PATCH" });
};

export const CartContext = createContext<{ 
  cart: Cart | null,
  addToCart: (productId: number) => Promise<Response>,
  cartQuantity: number,
  refetchCart: () => void
}>({ 
  cart: null,
  addToCart,
  cartQuantity: 0,
  refetchCart: () => { return }
 });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)

  const fetchCart = () => {
    fetch("http://localhost:3000/api/cart")
      .then((res) => res.json())
      .then((data) => setCart(data));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const cartQuantity = cart?.products.reduce((total, product) => total + product.quantity, 0) ?? 0

  return <CartContext.Provider value={{ cart, addToCart, cartQuantity, refetchCart: fetchCart }}>{children}</CartContext.Provider>;
}
