
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("foodsphereCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("foodsphereCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Get a consistent food ID
  const getFoodId = (food) => food.id || food._id;

  // Convert price into number
  const getPrice = (price) => {
    if (typeof price === "number") return price;

    const parsedPrice = parseFloat(
      String(price || "").replace(/[^0-9.]/g, "")
    );

    return Number.isNaN(parsedPrice) ? 0 : parsedPrice;
  };

  // ADD TO CART
  const addToCart = (food) => {
    const foodId = getFoodId(food);

    if (!foodId) return;

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => getFoodId(item) === foodId
      );

      if (existingItem) {
        return previousItems.map((item) =>
          getFoodId(item) === foodId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...food,
          id: foodId,
          price: getPrice(food.price),
          quantity: Number(food.cartQuantity) > 0 ? Number(food.cartQuantity) : 1,
        },
      ];
    });
  };

  // REMOVE FOOD
  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => getFoodId(item) !== id)
    );
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, quantity) => {
    setCartItems((previousItems) =>
      quantity <= 0
        ? previousItems.filter((item) => getFoodId(item) !== id)
        : previousItems.map((item) =>
            getFoodId(item) === id
              ? { ...item, quantity: Number(quantity) }
              : item
          )
    );
  };


  // UPDATE FOOD ADD-ONS
  const updateAddons = (id, addons) => {
    setCartItems((previousItems) => {
      const item = previousItems.find(
        (food) => getFoodId(food) === id
      );

      if (!item || item.isRescue || item.baseFoodId == null) {
        return previousItems;
      }

      const updatedAddons = addons.filter(
        (addon) => Number(addon.quantity) > 0
      );

      const basePrice = Number(item.basePrice);

      if (!Number.isFinite(basePrice)) {
        return previousItems;
      }

      const addonTotal = updatedAddons.reduce(
        (sum, addon) =>
          sum + Number(addon.price) * Number(addon.quantity),
        0
      );

      const newId = updatedAddons.length
        ? `${item.baseFoodId}-${updatedAddons.map(
            (addon) => `${addon.id}x${addon.quantity}`
          ).sort().join("-")}`
        : item.baseFoodId;

      const existing = previousItems.find(
        (food) => getFoodId(food) === newId &&
          getFoodId(food) !== id
      );

      const updated = {
        ...item,
        id: newId,
        addons: updatedAddons,
        price: basePrice + addonTotal,
        quantity: Number(item.quantity) +
          Number(existing?.quantity || 0),
      };

      if (item.availableQuantity != null &&
          updated.quantity > Number(item.availableQuantity)) {
        return previousItems;
      }

      return previousItems
        .filter((food) =>
          !existing || getFoodId(food) !== newId
        )
        .map((food) =>
          getFoodId(food) === id ? updated : food
        );
    });
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // TOTAL ITEMS
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // TOTAL PRICE
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + getPrice(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateAddons,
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
  return useContext(CartContext);
}
