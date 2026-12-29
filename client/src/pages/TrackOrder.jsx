import React, { useEffect, useState, useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  RefreshCw,
  Clock,
  MapPin,
  ShoppingBag,
  CreditCard,
  Package,
  AlertCircle,
  Truck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import OrderTimeline from "../components/OrderTimeline";

const API_URL = "http://localhost:5000/api/orders";

function TrackOrder() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email") || "";

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // FETCH ORDER DETAILS

  const fetchOrder = useCallback(async () => {
    try {
      setRefreshing(true);

      if (!id || !email) {
        throw new Error("Order ID and customer email are required.");
      }

      const response = await fetch(
        `${API_URL}/track/${id}?email=${encodeURIComponent(email)}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to track your order."
        );
      }

      setOrder(data.order);
      setLastUpdated(new Date());
      setError("");

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id, email]);

  // AUTOMATIC STATUS REFRESH

  useEffect(() => {
    fetchOrder();

    const interval = setInterval(() => {
      fetchOrder();
    }, 10000);

    return () => clearInterval(interval);
  }, [fetchOrder]);

  // CANCEL ORDER

  const cancelOrder = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setRefreshing(true);

      const response = await fetch(
        `${API_URL}/cancel/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            reason: "Cancelled by customer",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to cancel order."
        );
      }

      await fetchOrder();

      alert("Order cancelled successfully!");

    } catch (error) {
      alert(error.message);

    } finally {
      setRefreshing(false);
    }
  };

  // DATE FORMAT

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100d10] text-white">

      <Navbar />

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
          y: [0, -30, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-red-900/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32">

        {/* BACK BUTTON */}

        <Link
          to="/my-orders"
          className="mb-10 inline-flex items-center gap-2 text-gray-400 transition hover:text-red-400"
        >
          <ArrowLeft size={19} />
          Back to My Orders
        </Link>

        {/* PAGE HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm text-red-400">

            <Truck size={17} />

            LIVE ORDER TRACKING

          </span>

          <h1 className="mt-6 text-4xl font-bold md:text-6xl">

            Track Your

            <span className="text-red-500">
              {" "}Order
            </span>

          </h1>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">

            From our kitchen to your doorstep,
            stay updated every step of the way.

          </p>

        </motion.div>

        {/* LOADING */}

        {loading && (
          <div className="flex min-h-[400px] flex-col items-center justify-center">

            <RefreshCw
              size={45}
              className="animate-spin text-red-500"
            />

            <p className="mt-5 text-gray-400">
              Loading your order...
            </p>

          </div>
        )}

        {/* ERROR MESSAGE */}

        {!loading && error && (
          <div className="mx-auto mb-8 max-w-xl rounded-3xl border border-red-500/30 bg-red-500/10 p-10 text-center">

            <AlertCircle
              size={50}
              className="mx-auto mb-5 text-red-500"
            />

            <h2 className="text-2xl font-bold">
              Unable to Load Latest Order Status
            </h2>

            <p className="mt-4 text-gray-400">
              {error}
            </p>

            <button
              onClick={fetchOrder}
              disabled={refreshing}
              className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-bold hover:bg-red-700 disabled:opacity-50"
            >
              Try Again
            </button>

          </div>
        )}

        {/* ORDER CONTENT */}

        {!loading && order && (

          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">

            {/* LEFT SIDE - TIMELINE */}

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >

              <OrderTimeline
                orderStatus={order.orderStatus}
                statusHistory={order.statusHistory || []}
              />

              {/* REFRESH BUTTON */}

              <button
                onClick={fetchOrder}
                disabled={refreshing}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 py-4 font-semibold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
              >

                <RefreshCw
                  size={19}
                  className={refreshing ? "animate-spin" : ""}
                />

                {refreshing
                  ? "Refreshing..."
                  : "Refresh Order Status"}

              </button>

              <p className="mt-4 text-center text-xs text-gray-500">

                Automatically refreshes every 10 seconds.

                {lastUpdated && (
                  <span className="block mt-1">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                  </span>
                )}

              </p>

            </motion.div>

            {/* RIGHT SIDE - ORDER DETAILS */}

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >

              {/* ORDER INFORMATION */}

              <div className="rounded-3xl border border-white/10 bg-[#191419]/80 p-7 backdrop-blur-xl">

                <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">

                  <Package className="text-red-400" />

                  Order Information

                </h2>

                <div className="space-y-5">

                  <div className="flex justify-between gap-4">

                    <span className="text-gray-400">
                      Order ID
                    </span>

                    <span className="break-all font-semibold">
                      #{order._id.slice(-8).toUpperCase()}
                    </span>

                  </div>

                  <div className="flex justify-between gap-4">

                    <span className="text-gray-400">
                      Customer
                    </span>

                    <span>
                      {order.customerName}
                    </span>

                  </div>

                  <div className="flex justify-between gap-4">

                    <span className="text-gray-400">
                      Order Date
                    </span>

                    <span className="text-right">
                      {formatDate(order.orderDate)}
                    </span>

                  </div>

                  <div className="flex justify-between gap-4">

                    <span className="text-gray-400">
                      Order Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-bold ${
                        order.orderStatus === "Delivered"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {order.orderStatus}
                    </span>

                  </div>

                </div>

              </div>

              {/* ESTIMATED DELIVERY */}

              {!["Delivered", "Cancelled"].includes(
                order.orderStatus
              ) && (

                <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-7">

                  <div className="flex items-center gap-4">

                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="rounded-2xl bg-red-500/20 p-4"
                    >

                      <Clock
                        size={30}
                        className="text-red-400"
                      />

                    </motion.div>

                    <div>

                      <p className="text-sm text-gray-400">
                        Estimated Delivery
                      </p>

                      <h3 className="mt-2 text-lg font-bold">
                        {formatDate(order.estimatedDeliveryTime)}
                      </h3>

                    </div>

                  </div>

                </div>

              )}

              {/* ORDER ITEMS */}

              <div className="rounded-3xl border border-white/10 bg-[#191419]/80 p-7 backdrop-blur-xl">

                <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">

                  <ShoppingBag className="text-red-400" />

                  Your Food Items

                </h2>

                <div className="space-y-5">

                  {order.items.map((item, index) => (

                    <motion.div
                      key={item._id || index}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 border-b border-white/10 pb-5"
                    >

                      {item.foodId?.image ? (

                        <img
                          src={item.foodId.image}
                          alt={item.foodName}
                          className="h-20 w-20 rounded-xl object-cover"
                        />

                      ) : (

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-red-500/10">

                          <ShoppingBag className="text-red-400" />

                        </div>

                      )}

                      <div className="flex-1">

                        <h3 className="font-bold">
                          {item.foodName}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                          Quantity: {item.quantity}
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          ₹{Number(item.price).toFixed(2)} each
                        </p>

                      </div>

                      <span className="font-bold text-red-400">
                        ₹{Number(item.subtotal).toFixed(2)}
                      </span>

                    </motion.div>

                  ))}

                </div>

                <div className="mt-6 flex justify-between text-xl font-bold">

                  <span>Total Amount</span>

                  <span className="text-red-400">
                    ₹{Number(order.totalAmount).toFixed(2)}
                  </span>

                </div>

              </div>

              {/* DELIVERY ADDRESS */}

              <div className="rounded-3xl border border-white/10 bg-[#191419]/80 p-7">

                <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">

                  <MapPin className="text-red-400" />

                  Delivery Address

                </h2>

                <p className="leading-relaxed text-gray-400">
                  {order.deliveryAddress}
                </p>

                <p className="mt-3 text-gray-400">
                  Phone: {order.phone}
                </p>

              </div>

              {/* PAYMENT DETAILS */}

              <div className="rounded-3xl border border-white/10 bg-[#191419]/80 p-7">

                <h2 className="mb-5 flex items-center gap-3 text-xl font-bold">

                  <CreditCard className="text-red-400" />

                  Payment Details

                </h2>

                <div className="flex justify-between gap-3">

                  <span className="text-gray-400">
                    Payment Method
                  </span>

                  <span>{order.paymentMethod}</span>

                </div>

                <div className="mt-4 flex justify-between">

                  <span className="text-gray-400">
                    Payment Status
                  </span>

                  <span className="text-red-400">
                    {order.paymentStatus}
                  </span>

                </div>

              </div>

              {/* CANCEL ORDER */}

              {order.orderStatus === "Pending" && (

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={cancelOrder}
                  disabled={refreshing}
                  className="w-full rounded-xl border border-red-500/40 bg-red-500/10 py-4 font-bold text-red-400 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                >

                  Cancel Order

                </motion.button>

              )}

              {/* CONTINUE SHOPPING */}

              <Link
                to="/food-menu"
                className="block w-full rounded-xl bg-gradient-to-r from-red-700 to-red-500 py-4 text-center font-bold transition hover:opacity-90"
              >

                Continue Shopping

              </Link>

            </motion.div>

          </div>

        )}

      </div>

    </main>
  );
}

export default TrackOrder;