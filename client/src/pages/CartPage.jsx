import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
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
  Loader2,
  AlertCircle,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

const getSavedProfile = () => {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem("foodsphereProfile") || "null"
    );

    if (!savedProfile) return {};

    const baseAddress = savedProfile.address || "";
    const addressParts = [
      baseAddress,
      savedProfile.city,
      savedProfile.pincode,
    ].filter((part, index) => {
      if (!part) return false;
      if (index === 0) return true;
      return !baseAddress.toLowerCase().includes(String(part).toLowerCase());
    });

    return {
      customerName: savedProfile.name || "",
      email: savedProfile.email || "",
      phone: savedProfile.phone || "",
      deliveryAddress: addressParts.join(", "),
    };
  } catch {
    return {};
  }
};

function CartPage() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState(() => ({
    customerName: "",
    email: "",
    phone: "",
    deliveryAddress: "",
    paymentMethod: "Cash on Delivery",
    ...getSavedProfile(),
  }));

  // HANDLE INPUT CHANGES

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // PLACE ORDER

  const placeOrder = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const rescueItems = cartItems.filter((item) => item.isRescue);

    if (rescueItems.length > 0) {
      const rescueOrder = {
        id: `RS-${Date.now().toString(36).toUpperCase()}`,
        items: cartItems.map((item) => ({
          ...item,
          foodName: item.name || item.foodName,
          rescuePrice: Number(item.rescuePrice ?? item.price),
          originalPrice: Number(item.originalPrice ?? item.price),
        })),
        customer: {
          name: formData.customerName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
        },
        pickupSlot: {
          hotelName: rescueItems[0].hotelName || "FoodSphere partner hotel",
          address: rescueItems[0].hotelAddress || formData.deliveryAddress.trim(),
          start: rescueItems[0].pickupStart || new Date().toISOString(),
          end: rescueItems[0].pickupEnd || new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        },
        paymentMethod: "Pay at pickup",
        status: "Reserved",
        verificationCode: Math.floor(100000 + Math.random() * 900000).toString(),
        createdAt: new Date().toISOString(),
      };

      const savedOrders = JSON.parse(localStorage.getItem("foodsphereRescueOrders") || "[]");
      localStorage.setItem("foodsphereRescueOrders", JSON.stringify([rescueOrder, ...savedOrders]));
      clearCart();
      navigate(`/rescue-order-confirmation/${rescueOrder.id}`, { replace: true });
      return;
    }

    try {
      setLoading(true);

      const order = {
        id: `FS-${Date.now().toString(36).toUpperCase()}`,
        items: cartItems.map((item) => ({ ...item })),
        customerName: formData.customerName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        deliveryAddress: formData.deliveryAddress.trim(),
        paymentMethod: formData.paymentMethod,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
      };

      const savedOrders = JSON.parse(localStorage.getItem("foodsphereOrders") || "[]");
      localStorage.setItem("foodsphereOrders", JSON.stringify([order, ...savedOrders]));
      clearCart();
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    } catch (orderError) {
      setError(orderError.message || "Unable to place your order.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition focus:border-red-500";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100D10] px-4 pb-24 pt-28 text-white sm:px-8 lg:px-12">

      {/* BACKGROUND EFFECTS */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-700/20 blur-[120px]"
      />

      <motion.div
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-red-900/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* PAGE HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 border-b border-white/10 pb-8"
        >

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold tracking-[2px] text-red-300">

            <ShoppingCart size={17} />

            YOUR SHOPPING CART

          </span>

          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">

            My <span className="text-red-500">Cart</span>

          </h1>

          <p className="mt-3 text-sm text-gray-400 sm:text-base">
            Review your meals, update quantities, and choose how you want to receive them.
          </p>

        </motion.div>

        {/* EMPTY CART */}

        {cartItems.length === 0 ? (

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-white/10 bg-[#191417] p-12 text-center"
          >

            <ShoppingBag
              size={65}
              className="mx-auto mb-6 text-red-400"
            />

            <h2 className="text-3xl font-bold">
              Your Cart is Empty!
            </h2>

            <p className="mt-4 text-gray-400">
              Add some delicious food to your cart.
            </p>

            <Link
              to="/food-menu"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#b52125] px-8 py-4 font-bold transition hover:bg-red-600"
            >

              Explore Food

              <ArrowRight size={20} />

            </Link>

            <Link
              to="/my-orders"
              className="mt-5 block text-sm text-red-400 hover:underline"
            >
              View My Orders
            </Link>

          </motion.div>

        ) : (

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.75fr)]">

            {/* LEFT SIDE - CART ITEMS */}

            <div className="space-y-4">

              <div className="flex items-end justify-between gap-4 px-1">
                <div>
                  <h2 className="text-2xl font-bold">Your items</h2>
                  <p className="mt-1 text-sm text-gray-500">{totalItems} {totalItems === 1 ? "item" : "items"} in your cart</p>
                </div>
                <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400 sm:inline-flex">One cart · regular + rescue</span>
              </div>

              {cartItems.map((item, index) => (

                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="grid gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1c161a] to-[#171216] p-4 shadow-lg shadow-black/10 transition hover:border-white/20 sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:p-5"
                >

                  <img
                    src={item.image}
                    alt={item.name || item.foodName}
                    className="h-28 w-full rounded-xl object-cover sm:h-28 sm:w-28"
                  />

                  <div className="min-w-0">

                    <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="truncate text-lg font-bold">
                      {item.name || item.foodName}
                    </h3>
                    <span className="shrink-0 text-lg font-black text-red-300">₹{Number(item.price || 0).toFixed(2)}</span>
                    </div>

                    {item.isRescue && (
                      <span className="mt-2 inline-flex rounded-full bg-red-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-red-200">
                        Rescue deal · hotel pickup
                      </span>
                    )}

                    <p className="mt-2 text-sm text-gray-400">{item.isRescue ? `${item.hotelName || "Partner hotel"} · collect at pickup` : "Regular menu item · delivery available"}</p>

                    {/* QUANTITY BUTTONS */}

                    <div className="mt-4 inline-flex items-center overflow-hidden rounded-xl border border-white/10 bg-black/20">

                      <button
                        type="button"
                        disabled={loading || item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                        className="p-2.5 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                      >

                        <Minus size={17} />

                      </button>

                      <span className="min-w-10 text-center text-sm font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                        className="p-2.5 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                      >

                        <Plus size={17} />

                      </button>

                    </div>

                  </div>

                  {/* REMOVE ITEM */}

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name || item.foodName}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-sm text-gray-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-40 sm:self-end"
                  >

                    <Trash2 size={17} />

                    <span className="hidden sm:inline">Remove</span>

                  </button>

                </motion.div>

              ))}

              <Link
                to="/food-menu"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-4 font-semibold text-red-200 transition hover:bg-red-500/20 sm:w-fit"
              >
                <Plus size={18} />
                Add more items
              </Link>

            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}

            <div className="space-y-6">

              <motion.div
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-28 rounded-3xl border border-white/10 bg-[#191417] p-6 shadow-2xl shadow-black/20 sm:p-7"
              >

                <div className="mb-6 flex items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-[2px] text-red-300">CHECKOUT</p><h2 className="mt-1 text-2xl font-bold">Order summary</h2></div><span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">{totalItems} items</span></div>

                <div className="flex justify-between text-gray-400">

                  <span>Total Items</span>

                  <span>{totalItems}</span>

                </div>

                <div className="mt-6 flex justify-between border-t border-white/10 pt-6 text-xl font-bold">

                  <span>Total Price</span>

                  <span className="text-red-400">
                    ₹{Number(totalPrice).toFixed(2)}
                  </span>

                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-black/15 p-3 text-xs text-gray-400"><ShieldCheck size={15} className="mr-2 inline text-green-300" />Secure checkout · prices verified before order confirmation.</div>

                {!showCheckout && (

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowCheckout(true)}
                    className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#b52125] to-red-500 py-4 font-bold shadow-lg shadow-red-900/20"
                  >

                    Proceed to Order

                    <ArrowRight size={20} />

                  </motion.button>

                )}

              </motion.div>

              {/* CHECKOUT FORM */}

              {showCheckout && (

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-white/10 bg-[#191417] p-7"
                >

                  <h2 className="mb-2 flex items-center gap-3 text-2xl font-bold">

                    <Truck className="text-red-400" />

                    Delivery Details

                  </h2>

                  <p className="mb-7 text-sm text-gray-400">
                    Enter your details to complete the order.
                  </p>

                  <form
                    onSubmit={placeOrder}
                    className="space-y-5"
                  >

                    {/* CUSTOMER NAME */}

                    <div>

                      <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">

                        <User size={16} />

                        Full Name

                      </label>

                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        disabled={loading}
                        className={inputStyle}
                      />

                    </div>

                    {/* EMAIL */}

                    <div>

                      <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">

                        <Mail size={16} />

                        Email Address

                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        disabled={loading}
                        className={inputStyle}
                      />

                    </div>

                    {/* PHONE NUMBER */}

                    <div>

                      <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">

                        <Phone size={16} />

                        Phone Number

                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter 10-digit phone number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        disabled={loading}
                        className={inputStyle}
                      />

                    </div>

                    {/* DELIVERY ADDRESS */}

                    <div>

                      <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">

                        <MapPin size={16} />

                        Delivery Address

                      </label>

                      <p className="mb-2 text-xs text-gray-500">
                        This address is pre-filled from your profile. You can edit it for this order.
                      </p>

                      <textarea
                        name="deliveryAddress"
                        value={formData.deliveryAddress}
                        onChange={handleChange}
                        placeholder="Enter your complete delivery address"
                        rows={4}
                        required
                        disabled={loading}
                        className={inputStyle}
                      />

                    </div>

                    {/* PAYMENT METHOD */}

                    <div>

                      <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">

                        <CreditCard size={16} />

                        Payment Method

                      </label>

                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">

                        <label className="flex items-center gap-3">

                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Cash on Delivery"
                            checked={
                              formData.paymentMethod ===
                              "Cash on Delivery"
                            }
                            onChange={handleChange}
                            className="accent-red-500"
                          />

                          <span className="font-semibold">
                            Cash on Delivery
                          </span>

                        </label>

                        <p className="mt-2 pl-6 text-xs text-gray-400">
                          Pay when your food is delivered.
                        </p>

                      </div>

                    </div>

                    {/* ERROR MESSAGE */}

                    {error && (

                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                      >

                        <AlertCircle
                          size={20}
                          className="shrink-0"
                        />

                        {error}

                      </div>

                    )}

                    {/* PLACE ORDER BUTTON */}

                    <motion.button
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.97 }}
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-red-500 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                    >

                      {loading ? (

                        <>

                          <Loader2
                            size={20}
                            className="animate-spin"
                          />

                          Placing Order...

                        </>

                      ) : (

                        <>

                          <ShoppingBag size={20} />

                          Place Order

                          <ArrowRight size={19} />

                        </>

                      )}

                    </motion.button>

                  </form>

                </motion.div>

              )}

            </div>

          </div>

        )}

      </div>

    </main>
  );
}

export default CartPage;
