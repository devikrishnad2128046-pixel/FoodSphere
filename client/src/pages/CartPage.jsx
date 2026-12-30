import foods from "../data/foods";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { checkAllergy, checkDietary } from "../utils/allergyCheck";

import {
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const money = (value) =>
  `₹${Number(value || 0).toFixed(2)}`;

const panel =
  "rounded-2xl border border-white/10 bg-[#1c161d] p-5 sm:p-7 shadow-xl shadow-black/20";

const buttonStyle =
  "flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#b91c35] to-[#ed4056] px-5 py-4 font-semibold text-white shadow-lg shadow-red-950/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50";

const inputStyle =
  "w-full min-w-0 rounded-xl border border-white/10 bg-[#120e14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10";

const animation = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 },
};

function getSavedProfile() {
  try {
    return JSON.parse(
      localStorage.getItem("foodsphereProfile") || "{}"
    ) || {};
  } catch {
    return {};
  }
}

function CartPage() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    updateAddons,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();


  const [editingItem, setEditingItem] = useState(null);
  const [editQuantities, setEditQuantities] = useState({});

  const getAddonOptions = (item) =>
    foods.find(
      (food) => String(food.id) === String(item.baseFoodId)
    )?.addons || [];

  const openEditAddons = (item) => {
    setEditingItem(item);
    setEditQuantities(
      Object.fromEntries(
        (item.addons || []).map(
          (addon) => [addon.id, Number(addon.quantity || 1)]
        )
      )
    );
  };

  const changeEditQuantity = (id, amount) => {
    setEditQuantities((previous) => ({
      ...previous,
      [id]: Math.max(0, Number(previous[id] || 0) + amount),
    }));
  };

  const editedAddons = editingItem
    ? getAddonOptions(editingItem)
        .filter((addon) => Number(editQuantities[addon.id]) > 0)
        .map((addon) => ({
          ...addon,
          quantity: Number(editQuantities[addon.id]),
        }))
    : [];

  const editedPrice = editingItem
    ? Number(editingItem.basePrice) +
      editedAddons.reduce(
        (sum, addon) => sum + Number(addon.price) * addon.quantity,
        0
      )
    : 0;

  const saveEditedAddons = () => {
    if (!editingItem) return;

    const newId = editedAddons.length
      ? `${editingItem.baseFoodId}-${editedAddons.map(
          (addon) => `${addon.id}x${addon.quantity}`
        ).sort().join("-")}`
      : editingItem.baseFoodId;

    const existing = cartItems.find(
      (item) => item.id === newId && item.id !== editingItem.id
    );

    const quantity = Number(editingItem.quantity) +
      Number(existing?.quantity || 0);

    if (editingItem.availableQuantity != null &&
        quantity > Number(editingItem.availableQuantity)) {
      alert("Not enough food available.");
      return;
    }

    updateAddons(editingItem.id, editedAddons);
    setEditingItem(null);
  };

  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState(() => {
    const profile = getSavedProfile();

    return {
      customerName: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
      deliveryAddress: [
        profile.address,
        profile.city,
        profile.pincode,
      ]
        .filter(Boolean)
        .join(", "),
      paymentMethod: "Cash on Delivery",
    };
  });

  const profile = getSavedProfile();

  const rescueItems = cartItems.filter(
    (item) => item.isRescue
  );

  const isRescue = rescueItems.length > 0;

  const mixedCart =
    isRescue && cartItems.some((item) => !item.isRescue);

  const multipleHotels =
    new Set(
      rescueItems.map((item) => item.hotelName || "")
    ).size > 1;

  const blocked = mixedCart || multipleHotels;

  // ALLERGY CHECK

  const allergyResults = cartItems.map((food) => ({
    name: food.foodName || food.name,
    ...checkAllergy(food, profile.allergies),
    dietary: checkDietary(food, profile.preference),
  }));

  const needsSafetyReview = allergyResults.some(
    (food) =>
      food.hasWarning ||
      food.needsReview ||
      food.dietary === "Mismatch" ||
      food.dietary === "Review required"
  );

  // INPUT CHANGE

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // CHANGE CHECKOUT STEP

  const changeStep = (next) => {
    setShowCheckout(next);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // PLACE ORDER

  const placeOrder = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (!cartItems.length) {
      setError("Your cart is empty.");
      return;
    }

    if (blocked) {
      setError(
        "Please place regular and rescue food orders separately. Rescue orders must be from one hotel."
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (needsSafetyReview) {
      const confirmed = window.confirm(
        "Allergy or dietary information requires review. Have you confirmed ingredients and cross-contact risks with the hotel? Cancel if you are unsure."
      );

      if (!confirmed) return;
    }

    try {
      setLoading(true);

      // RESCUE ORDER

      if (isRescue) {
        const rescueOrder = {
          id: `RS-${Date.now()
            .toString(36)
            .toUpperCase()}`,

          items: cartItems.map((item) => ({
            ...item,
            foodName: item.name || item.foodName,
            rescuePrice: Number(
              item.rescuePrice ?? item.price
            ),
            originalPrice: Number(
              item.originalPrice ?? item.price
            ),
          })),

          customer: {
            name: formData.customerName.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
          },

          pickupSlot: {
            hotelName:
              rescueItems[0].hotelName ||
              "FoodSphere partner hotel",

            address:
              rescueItems[0].hotelAddress ||
              formData.deliveryAddress.trim(),

            start:
              rescueItems[0].pickupStart ||
              new Date().toISOString(),

            end:
              rescueItems[0].pickupEnd ||
              new Date(
                Date.now() + 60 * 60 * 1000
              ).toISOString(),
          },

          paymentMethod: "Pay at pickup",
          status: "Reserved",

          verificationCode: Math.floor(
            100000 + Math.random() * 900000
          ).toString(),

          createdAt: new Date().toISOString(),
        };

        const savedOrders = JSON.parse(
          localStorage.getItem(
            "foodsphereRescueOrders"
          ) || "[]"
        );

        localStorage.setItem(
          "foodsphereRescueOrders",
          JSON.stringify([rescueOrder, ...savedOrders])
        );

        clearCart();

        navigate(
          `/rescue-order-confirmation/${rescueOrder.id}`,
          { replace: true }
        );

        return;
      }

      // REGULAR FOOD ORDER

      const order = {
        id: `FS-${Date.now()
          .toString(36)
          .toUpperCase()}`,

        items: cartItems.map((item) => ({
          ...item,
        })),

        customerName: formData.customerName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        deliveryAddress: formData.deliveryAddress.trim(),

        totalAmount: Number(totalPrice),
        paymentMethod: formData.paymentMethod,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
      };

      const savedOrders = JSON.parse(
        localStorage.getItem("foodsphereOrders") || "[]"
      );

      localStorage.setItem(
        "foodsphereOrders",
        JSON.stringify([order, ...savedOrders])
      );

      clearCart();

      localStorage.setItem(
        "foodsphereOrderEmail",
        order.email
      );

      navigate(`/order-confirmation/${order.id}`, {
        replace: true,
      });
    } catch (err) {
      setError(err.message || "Unable to place your order.");
    } finally {
      setLoading(false);
    }
  };

  // ALLERGY INFORMATION CARD

  const allergyCard = (
    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
      <h3 className="flex items-center gap-2 font-semibold text-amber-300">
        <ShieldCheck size={19} />
        Allergy & Ingredients
      </h3>

      <div className="mt-4 space-y-4">
        {allergyResults.map((food, index) => (
          <div
            key={index}
            className="border-b border-white/5 pb-3 last:border-0 last:pb-0"
          >
            <p className="text-sm font-semibold">
              {food.name}
            </p>

            {food.hasWarning && (
              <p className="mt-2 rounded-lg bg-red-500/10 p-3 text-xs text-red-300">
                Possible allergy match:{" "}
                {food.matches.join(", ")}
              </p>
            )}

            {food.needsReview && (
              <p className="mt-2 text-xs leading-relaxed text-amber-200">
                Ingredients are unverified. Please
                confirm with the hotel.
              </p>
            )}

            <p
              className={`mt-2 text-xs ${
                food.dietary === "Mismatch"
                  ? "text-red-400"
                  : "text-gray-400"
              }`}
            >
              Dietary Check: {food.dietary}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-gray-400">
        Confirm ingredients and cross-contact risks
        before ordering. Demo checks do not guarantee
        food safety.
      </p>
    </div>
  );

  return (
    <main className="relative min-h-screen bg-[#100d12] px-4 pb-20 pt-28 text-white sm:px-8">

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-red-900/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* HEADER */}

        <motion.header
          {...animation}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[3px] text-red-400">
              FOODSPHERE
            </p>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              {showCheckout ? "Checkout" : "My Cart"}
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              {showCheckout
                ? "Complete your order details."
                : `${totalItems} items in your cart`}
            </p>
          </div>

          <Link
            to="/food-menu"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-gray-300 transition hover:border-red-500/40 hover:text-red-300"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </motion.header>

        {/* CHECKOUT STEPS */}

<div className="mb-8 rounded-xl border border-white/10 bg-[#191419] px-4 py-5 sm:px-8">

  <div className="grid grid-cols-3 gap-3 sm:gap-8">

    {[
      { label: "My Cart", Icon: ShoppingBag },
      {
        label: isRescue ? "Pickup" : "Delivery",
        Icon: Truck,
      },
      { label: "Confirm", Icon: CheckCircle2 },
    ].map(({ label, Icon }, index) => {

      const currentStep = showCheckout ? 1 : 0;
      const active = index === currentStep;
      const completed = index < currentStep;

      return (
        <div key={index} className="relative">

          <motion.button
            type="button"
            disabled={
              index === 2 ||
              loading ||
              (index === 1 &&
                (!cartItems.length || blocked))
            }
            onClick={() => changeStep(index === 1)}
            aria-current={active ? "step" : undefined}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "transparent",
              boxShadow: "none",
              border: "none",
              padding: "8px 0 16px",
              borderRadius: 0,
            }}
            className={`flex w-full items-center justify-center gap-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
              active
                ? "text-rose-400"
                : completed
                ? "text-gray-200"
                : "text-gray-500"
            }`}
          >

            {completed ? (
              <CheckCircle2 size={19} />
            ) : (
              <Icon size={19} />
            )}

            {label}

          </motion.button>

          <div className="relative h-[2px] overflow-hidden rounded-full bg-white/10">

            <motion.div
              initial={false}
              animate={{
                width: active || completed
                  ? "100%"
                  : "0%",
              }}
              transition={{
                duration: 0.45,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-700 to-rose-400"
            />

          </div>

        </div>
      );
    })}

  </div>

</div>

        {/* EMPTY CART */}

        {cartItems.length === 0 ? (
          <motion.div
            {...animation}
            className={`${panel} py-16 text-center`}
          >
            <ShoppingBag
              size={65}
              className="mx-auto mb-5 text-red-400"
            />

            <h2 className="text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-3 text-gray-400">
              Discover something delicious today.
            </p>

            <Link
              to="/food-menu"
              className={`${buttonStyle} mx-auto mt-7 max-w-xs`}
            >
              Explore Food
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/my-orders"
              className="mt-5 inline-block text-sm text-red-400"
            >
              View My Orders
            </Link>
          </motion.div>
        ) : (

          /* MAIN TWO COLUMN LAYOUT */

          <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] lg:grid-cols-[minmax(0,1fr)_360px]">

            {/* LEFT COLUMN */}

            <AnimatePresence mode="wait">

              {!showCheckout ? (

                /* CART VIEW */

                <motion.section
                  key="cart"
                  {...animation}
                  className="min-w-0 space-y-5"
                >
                  <div className={panel}>

                    <div className="mb-5 flex items-center justify-between">
                      <h2 className="text-xl font-semibold">
                        Your Food
                      </h2>

                      <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-400">
                        {totalItems} Items
                      </span>
                    </div>

                    <div className="divide-y divide-white/10">

                      {cartItems.map((item) => (
                        <motion.article
                          layout
                          key={item.id}
                          className="flex items-start gap-3 py-5 first:pt-0 last:pb-0 sm:gap-5"
                        >

                          {/* FOOD IMAGE */}

                          <div className="shrink-0 overflow-hidden rounded-xl">
                            <motion.img
                              whileHover={{ scale: 1.06 }}
                              src={item.image}
                              alt={
                                item.name || item.foodName
                              }
                              className="h-20 w-20 object-cover sm:h-28 sm:w-28"
                            />
                          </div>

                          {/* FOOD DETAILS */}

                          <div className="min-w-0 flex-1">

                            <h3 className="font-semibold leading-snug sm:text-lg">
                              {item.name || item.foodName}
                            </h3>

                            <p className="mt-1 text-xs text-gray-400">
                              {item.isRescue
                                ? `${
                                    item.hotelName ||
                                    "Partner hotel"
                                  } · Pickup`
                                : item.foodType ||
                                  "Food Delivery"}
                            </p>

                            {item.addons?.length > 0 && (
                              <p className="mt-2 text-xs text-gray-400">
                                {item.addons
                                  .map(
                                    (addon) =>
                                      `${addon.name} × ${
                                        addon.quantity || 1
                                      }`
                                  )
                                  .join(", ")}
                              </p>
                            )}

                            
                            {!item.isRescue &&
                              Number.isFinite(Number(item.basePrice)) &&
                              item.basePrice != null &&
                              getAddonOptions(item).length > 0 && (
                              <button
                                type="button"
                                disabled={loading}
                                onClick={() => openEditAddons(item)}
                                style={{
                                  background: "transparent",
                                  boxShadow: "none",
                                  border: "none",
                                  padding: 0,
                                }}
                                className="mt-2 block text-xs font-semibold text-rose-400 hover:text-white"
                              >
                                Edit Add-ons
                              </button>
                            )}

{/* QUANTITY */}

                            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 p-1">

                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                disabled={
                                  loading ||
                                  item.quantity <= 1
                                }
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-white/10 disabled:opacity-30"
                              >
                                <Minus size={16} />
                              </button>

                              <span className="min-w-5 text-center text-sm font-semibold">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={
                                  loading ||
                                  (item.availableQuantity != null &&
                                    item.quantity >=
                                      Number(
                                        item.availableQuantity
                                      ))
                                }
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 transition hover:bg-red-500 disabled:opacity-30"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          </div>

                          {/* PRICE AND REMOVE */}

                          <div className="flex shrink-0 flex-col items-end gap-5">

                            <span className="text-sm font-bold text-red-300 sm:text-lg">
                              {money(
                                Number(item.price) *
                                  item.quantity
                              )}
                            </span>

                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              type="button"
                              disabled={loading}
                              aria-label={`Remove ${
                                item.name || item.foodName
                              }`}
                              onClick={() =>
                                removeFromCart(item.id)
                              }
                              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                            >
                              <Trash2 size={18} />
                            </motion.button>

                          </div>
                        </motion.article>
                      ))}
                    </div>

                    <Link
                      to="/food-menu"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-400 transition hover:text-white"
                    >
                      <Plus size={18} />
                      Add More Food
                    </Link>

                  </div>

                  {allergyCard}

                </motion.section>
              ) : (

                /* CHECKOUT VIEW */

                <motion.section
                  key="checkout"
                  {...animation}
                  className="min-w-0 space-y-5"
                >
                  <form
                    id="foodsphere-checkout"
                    onSubmit={placeOrder}
                    className={panel}
                  >

                    <h2 className="flex items-center gap-3 text-xl font-semibold">
                      <Truck
                        size={23}
                        className="text-red-400"
                      />

                      {isRescue
                        ? "Pickup Details"
                        : "Delivery Details"}
                    </h2>

                    <p className="mb-6 mt-2 text-sm text-gray-400">
                      Enter your details to complete
                      your order.
                    </p>

                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* FULL NAME */}

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="customerName"
                          className="mb-2 flex items-center gap-2 text-sm text-gray-300"
                        >
                          <User size={16} />
                          Full Name
                        </label>

                        <input
                          id="customerName"
                          type="text"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          autoComplete="name"
                          required
                          disabled={loading}
                          className={inputStyle}
                        />
                      </div>

                      {/* EMAIL */}

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 flex items-center gap-2 text-sm text-gray-300"
                        >
                          <Mail size={16} />
                          Email Address
                        </label>

                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter email"
                          autoComplete="email"
                          required
                          disabled={loading}
                          className={inputStyle}
                        />
                      </div>

                      {/* PHONE */}

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 flex items-center gap-2 text-sm text-gray-300"
                        >
                          <Phone size={16} />
                          Phone Number
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="10-digit number"
                          pattern="[0-9]{10}"
                          maxLength={10}
                          autoComplete="tel"
                          required
                          disabled={loading}
                          className={inputStyle}
                        />
                      </div>

                      {/* ADDRESS */}

                      <div className="sm:col-span-2">

                        <label
                          htmlFor="deliveryAddress"
                          className="mb-2 flex items-center gap-2 text-sm text-gray-300"
                        >
                          <MapPin size={16} />
                          {isRescue
                            ? "Contact Address"
                            : "Delivery Address"}
                        </label>

                        <textarea
                          id="deliveryAddress"
                          name="deliveryAddress"
                          value={formData.deliveryAddress}
                          onChange={handleChange}
                          placeholder="Enter your complete address"
                          autoComplete="street-address"
                          rows={4}
                          required
                          disabled={loading}
                          className={inputStyle}
                        />

                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => changeStep(false)}
                      className="mt-6 flex items-center gap-2 text-sm font-medium text-red-400 hover:text-white"
                    >
                      <ArrowLeft size={17} />
                      Back to Cart
                    </button>

                  </form>

                  {allergyCard}

                </motion.section>
              )}

            </AnimatePresence>

            {/* RIGHT COLUMN */}

            <aside className="min-w-0 space-y-5 md:sticky md:top-28">

              {/* PAYMENT METHOD */}

              {showCheckout && (
                <motion.div
                  {...animation}
                  className={panel}
                >
                  <h2 className="mb-4 flex items-center gap-3 font-semibold">
                    <CreditCard
                      size={20}
                      className="text-red-400"
                    />
                    Payment Method
                  </h2>

                  <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4">

                    <CheckCircle2
                      size={22}
                      className="shrink-0 text-red-400"
                    />

                    <div>
                      <p className="text-sm font-semibold">
                        {isRescue
                          ? "Pay at Pickup"
                          : "Cash on Delivery"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {isRescue
                          ? "Pay when collecting your food."
                          : "Pay when your food arrives."}
                      </p>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* ORDER SUMMARY */}

              <motion.div
                {...animation}
                className={panel}
              >

                <h2 className="text-xl font-semibold">
                  Order Summary
                </h2>

                
                {/* DETAILED PRICE BREAKDOWN */}

                <div className="mt-6 space-y-4">

                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Total Items</span>
                    <span className="font-medium text-white">
                      {totalItems}
                    </span>
                  </div>

                  <div className="border-t border-white/10" />

                  {/* INDIVIDUAL FOOD PRICES */}

                  {cartItems.map((item) => {

                    const quantity = Number(item.quantity);

                    const addonTotal = (item.addons || []).reduce(
                      (sum, addon) =>
                        sum + Number(addon.price) *
                        Number(addon.quantity || 1),
                      0
                    );

                    const basePrice = Number(
                      item.basePrice ?? (Number(item.price) - addonTotal)
                    );

                    return (
                      <div
                        key={item.id}
                        className="space-y-3 border-b border-white/10 pb-4"
                      >

                        <div className="flex items-start justify-between gap-3 text-sm">

                          <div className="min-w-0">
                            <p className="font-semibold text-white">
                              {item.foodName || item.name} × {quantity}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {money(basePrice)} per item
                            </p>
                          </div>

                          <span className="shrink-0 font-medium text-white">
                            {money(basePrice * quantity)}
                          </span>

                        </div>

                        {(item.addons || []).map((addon) => (

                          <div
                            key={addon.id}
                            className="flex items-start justify-between gap-3 pl-3 text-xs text-gray-400"
                          >

                            <div>
                              <p>
                                ↳ {addon.name} × {
                                  Number(addon.quantity || 1) * quantity
                                }
                              </p>

                              <p className="mt-1 text-gray-500">
                                {money(addon.price)} each
                              </p>
                            </div>

                            <span className="shrink-0">
                              {money(
                                Number(addon.price) *
                                Number(addon.quantity || 1) *
                                quantity
                              )}
                            </span>

                          </div>

                        ))}

                      </div>
                    );
                  })}

                  {/* FOOD SUBTOTAL */}

                  <div className="flex justify-between gap-3 text-sm text-gray-400">

                    <span>Food Subtotal</span>

                    <span className="font-medium text-white">
                      {money(
                        cartItems.reduce((sum, item) => {

                          const addonTotal = (item.addons || []).reduce(
                            (total, addon) =>
                              total + Number(addon.price) *
                              Number(addon.quantity || 1),
                            0
                          );

                          return sum + (
                            Number(item.basePrice ??
                              (Number(item.price) - addonTotal))
                            * Number(item.quantity)
                          );

                        }, 0)
                      )}
                    </span>

                  </div>

                  {/* ADD-ONS TOTAL */}

                  <div className="flex justify-between gap-3 text-sm text-gray-400">

                    <span>Add-ons Total</span>

                    <span className="font-medium text-white">
                      {money(
                        cartItems.reduce(
                          (sum, item) =>
                            sum + (item.addons || []).reduce(
                              (total, addon) =>
                                total + Number(addon.price) *
                                Number(addon.quantity || 1) *
                                Number(item.quantity),
                              0
                            ),
                          0
                        )
                      )}
                    </span>

                  </div>

                </div>

                <div className="my-6 border-t border-dashed border-white/15" />

                <div className="mb-6 flex items-center justify-between gap-3">

                  <span className="font-semibold">
                    Total Amount
                  </span>

                  <motion.span
                    key={totalPrice}
                    initial={{ opacity: 0.5, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-2xl font-bold text-red-300"
                  >
                    {money(totalPrice)}
                  </motion.span>

                </div>

                {/* ORDER RESTRICTION */}

                {blocked && (
                  <p
                    role="alert"
                    className="mb-4 rounded-xl bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200"
                  >
                    Order regular and rescue food
                    separately. Rescue food must be
                    collected from one hotel per order.
                  </p>
                )}

                {/* ERROR MESSAGE */}

                {error && (
                  <div
                    role="alert"
                    className="mb-4 flex gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
                  >
                    <AlertCircle
                      size={18}
                      className="shrink-0"
                    />
                    {error}
                  </div>
                )}

                {/* CHECKOUT BUTTON */}

                {!showCheckout ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    disabled={blocked}
                    onClick={() => changeStep(true)}
                    className={buttonStyle}
                  >
                    Continue to Checkout
                    <ArrowRight size={19} />
                  </motion.button>
                ) : (

                  /* PLACE ORDER BUTTON */

                  <motion.button
                    whileHover={{
                      scale: loading ? 1 : 1.02,
                    }}
                    whileTap={{
                      scale: loading ? 1 : 0.97,
                    }}
                    type="submit"
                    form="foodsphere-checkout"
                    disabled={loading || blocked}
                    className={buttonStyle}
                  >
                    {loading ? (
                      <>
                        <Loader2
                          size={19}
                          className="animate-spin"
                        />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={19} />
                        Place Order
                        <ArrowRight size={18} />
                      </>
                    )}
                  </motion.button>
                )}

                <p className="mt-5 flex items-center gap-2 text-xs leading-relaxed text-gray-400">
                  <ShieldCheck
                    size={17}
                    className="shrink-0 text-red-400"
                  />
                  Review your details before confirming.
                </p>

              </motion.div>

            </aside>

          </div>
        )}

      </div>
    
      {/* EDIT ADD-ONS POPUP */}

      <AnimatePresence>
        {editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Edit meal add-ons"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#191519] p-5 shadow-2xl sm:p-8"
            >

              <div className="flex items-start justify-between gap-4">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-red-300">
                    Customize your meal
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {editingItem.name || editingItem.foodName}
                  </h2>

                  <p className="mt-2 text-sm text-gray-400">
                    Edit your favourite add-ons.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close popup"
                  onClick={() => setEditingItem(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-xl"
                >
                  ×
                </button>

              </div>

              <div className="mt-7 space-y-3">

                {getAddonOptions(editingItem).map((addon) => {

                  const quantity = Number(
                    editQuantities[addon.id] || 0
                  );

                  return (
                    <div
                      key={addon.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                        quantity > 0
                          ? "border-red-500/50 bg-red-500/5"
                          : "border-white/10 bg-black/20"
                      }`}
                    >

                      <div className="flex min-w-0 flex-1 items-center gap-3">

                        <input
                          type="checkbox"
                          aria-label={addon.name}
                          checked={quantity > 0}
                          onChange={(e) =>
                            setEditQuantities((previous) => ({
                              ...previous,
                              [addon.id]: e.target.checked ? 1 : 0,
                            }))
                          }
                          className="h-5 w-5 shrink-0 accent-red-600"
                        />

                        <div>
                          <p className="text-sm font-semibold">
                            {addon.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            Optional hotel add-on
                          </p>
                        </div>

                      </div>

                      <div className="flex items-center gap-2">

                        <span className="mr-2 text-sm font-bold text-red-300">
                          +₹{addon.price}
                        </span>

                        <button
                          type="button"
                          aria-label={`Decrease ${addon.name}`}
                          disabled={quantity === 0}
                          onClick={() => changeEditQuantity(addon.id, -1)}
                          style={{ width: 32, height: 32, padding: 0 }}
                          className="flex items-center justify-center rounded-lg bg-red-900 disabled:opacity-30"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="w-5 text-center text-sm font-bold">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Increase ${addon.name}`}
                          onClick={() => changeEditQuantity(addon.id, 1)}
                          style={{ width: 32, height: 32, padding: 0 }}
                          className="flex items-center justify-center rounded-lg bg-red-600"
                        >
                          <Plus size={15} />
                        </button>

                      </div>

                    </div>
                  );
                })}

              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">

                <div>
                  <p className="text-xs text-gray-400">
                    Total for {editingItem.quantity} item(s)
                  </p>

                  <p className="mt-1 text-2xl font-bold text-red-300">
                    {money(editedPrice * editingItem.quantity)}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={saveEditedAddons}
                  className="rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-5 py-3 font-bold text-white"
                >
                  Update Cart
                </motion.button>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

</main>
  );
}

export default CartPage;