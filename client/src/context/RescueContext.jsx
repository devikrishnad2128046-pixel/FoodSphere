import { createContext, useContext, useEffect, useState } from "react";
import { createRescueSeed } from "../data/rescueFoods";
import { getRescueStatus, isPurchasable } from "../utils/rescueUtils";

const LISTINGS_KEY = "foodsphereRescueListings";
const ORDERS_KEY = "foodsphereRescueOrders";
const RescueContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export function RescueProvider({ children }) {
  const [listings, setListings] = useState(() => readStorage(LISTINGS_KEY, createRescueSeed()));
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []));

  useEffect(() => localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings)), [listings]);
  useEffect(() => localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)), [orders]);

  const addListing = (listing) => {
    const created = { ...listing, id: `rescue-${Date.now()}`, createdAt: new Date().toISOString(), isAvailable: true };
    setListings((previous) => [created, ...previous]);
    return created;
  };

  const updateListing = (id, changes) => setListings((previous) => previous.map((item) => item.id === id ? { ...item, ...changes } : item));
  const deleteListing = (id) => setListings((previous) => previous.filter((item) => item.id !== id));

  const createOrder = ({ items, customer, pickupSlot, paymentMethod }) => {
    const currentTime = Date.now();
    const invalid = items.find(({ id, quantity }) => {
      const listing = listings.find((item) => item.id === id);
      return !listing || !isPurchasable(listing, currentTime) || Number(quantity) > Number(listing.quantity);
    });
    if (invalid) throw new Error("One or more rescue meals are no longer available in the requested quantity.");

    const selected = items.map(({ id, quantity }) => {
      const listing = listings.find((item) => item.id === id);
      return { ...listing, quantity: Number(quantity) };
    });
    const order = {
      id: `RS-${Date.now().toString(36).toUpperCase()}`,
      items: selected,
      customer,
      pickupSlot,
      paymentMethod,
      status: "Reserved",
      verificationCode: Math.floor(100000 + Math.random() * 900000).toString(),
      createdAt: new Date().toISOString(),
    };
    setListings((previous) => previous.map((listing) => {
      const item = items.find(({ id }) => id === listing.id);
      return item ? { ...listing, quantity: Number(listing.quantity) - Number(item.quantity) } : listing;
    }));
    setOrders((previous) => [order, ...previous]);
    return order;
  };

  const cancelOrder = (orderId) => {
    const order = orders.find((item) => item.id === orderId);
    if (!order || !["Reserved", "Confirmed"].includes(order.status)) return false;
    setOrders((previous) => previous.map((item) => item.id === orderId ? { ...item, status: "Cancelled", cancelledAt: new Date().toISOString() } : item));
    setListings((previous) => previous.map((listing) => {
      const ordered = order.items.find((item) => item.id === listing.id);
      return ordered ? { ...listing, quantity: Number(listing.quantity) + Number(ordered.quantity) } : listing;
    }));
    return true;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((previous) => previous.map((item) => item.id === orderId ? { ...item, status } : item));
  };

  const value = {
    listings,
    orders,
    addListing,
    updateListing,
    deleteListing,
    createOrder,
    cancelOrder,
    updateOrderStatus,
    getStatus: getRescueStatus,
  };

  return <RescueContext.Provider value={value}>{children}</RescueContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useRescue = () => useContext(RescueContext);
