import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "foodsphereRescueCart";
const RescueCartContext = createContext(null);

const readCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
};

export function RescueCartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCart);
  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(cartItems)), [cartItems]);

  const addToRescueCart = (listing, quantity = 1) => {
    setCartItems((previous) => {
      const existing = previous.find((item) => item.id === listing.id);
      if (existing) return previous.map((item) => item.id === listing.id ? { ...item, quantity: Math.min(Number(listing.quantity), item.quantity + quantity) } : item);
      return [...previous, { ...listing, quantity: Math.min(Number(listing.quantity), Number(quantity)) }];
    });
  };
  const removeFromRescueCart = (id) => setCartItems((previous) => previous.filter((item) => item.id !== id));
  const updateRescueQuantity = (id, quantity) => setCartItems((previous) => previous.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(Number(item.quantity), Number(quantity))) } : item));
  const clearRescueCart = () => setCartItems([]);
  const total = cartItems.reduce((sum, item) => sum + Number(item.rescuePrice) * Number(item.quantity), 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + Number(item.originalPrice) * Number(item.quantity), 0);
  const value = useMemo(() => ({ cartItems, addToRescueCart, removeFromRescueCart, updateRescueQuantity, clearRescueCart, total, originalTotal, totalItems: cartItems.reduce((sum, item) => sum + Number(item.quantity), 0) }), [cartItems, total, originalTotal]);
  return <RescueCartContext.Provider value={value}>{children}</RescueCartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useRescueCart = () => useContext(RescueCartContext);
