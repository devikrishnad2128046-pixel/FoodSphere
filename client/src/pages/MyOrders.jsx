import myOrdersBg from "../assets/images/my-orders-bg.png";
import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ShoppingBag,
  Package,
  Truck,
  Clock,
  Search,
  RefreshCw,
  ArrowRight,
  Mail,
  XCircle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";



function MyOrders() {
  const [foodSearch, setFoodSearch] = useState("");

  const [activeEmail] = useState(
    () => localStorage.getItem("foodsphereOrderEmail") || ""
  );

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState("All");
  const [cancelling, setCancelling] = useState(null);

  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Preparing",
    "Ready for Delivery",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ];


  // FETCH LOCAL ORDERS

  const fetchOrders = useCallback(async (customerEmail) => {
    try {
      setLoading(true);
      setError("");

      const savedOrders = JSON.parse(
        localStorage.getItem("foodsphereOrders") || "[]"
      );

      const selectedEmail = customerEmail?.trim().toLowerCase();

      const filtered = savedOrders.filter(
        (order) =>
          !selectedEmail ||
          order.email?.trim().toLowerCase() === selectedEmail
      );

      const formattedOrders = filtered.map((order) => {

        const items = (order.items || []).map((item) => {

          const price = Number(item.price ?? 0);
          const quantity = Number(item.quantity ?? 1);

          return {
            ...item,
            foodName: item.foodName || item.name,
            price,
            quantity,
            subtotal: price * quantity,
          };
        });

        return {
          ...order,
          _id: order.id || order._id,
          orderStatus: order.status || order.orderStatus || "Pending",
          items,
          totalAmount: order.totalAmount ?? items.reduce(
            (sum, item) => sum + item.subtotal,
            0
          ),
          paymentStatus: order.paymentStatus || "Not recorded",
        };
      });

      setOrders(formattedOrders);
      setSearched(true);

    } catch (error) {
      setError(error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // AUTOMATICALLY LOAD ORDERS

  useEffect(() => {
    fetchOrders(activeEmail);
  }, [fetchOrders, activeEmail]);

  // SEARCH ORDERS

  const handleSearch = (e) => {
    e.preventDefault();
    setFilter("All");
    fetchOrders(activeEmail);
  };

  // CANCEL ORDER

  const cancelOrder = async (orderId) => {

    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    try {
      setCancelling(orderId);

      const savedOrders = JSON.parse(
        localStorage.getItem("foodsphereOrders") || "[]"
      );

      const updatedOrders = savedOrders.map((order) => {

        if (
          (order.id || order._id) === orderId &&
          ["Pending", "Confirmed"].includes(
            order.status || order.orderStatus
          )
        ) {
          return {
            ...order,
            status: "Cancelled",
            orderStatus: "Cancelled",
            cancelledAt: new Date().toISOString(),
          };
        }

        return order;
      });

      localStorage.setItem(
        "foodsphereOrders",
        JSON.stringify(updatedOrders)
      );

      await fetchOrders(activeEmail);

    } catch (error) {
      alert(error.message);
    } finally {
      setCancelling(null);
    }
  };

  // FILTER ORDERS

  const filteredOrders = orders.filter((order) =>
    (order.items || []).some((item) =>
      String(item.foodName || item.name || "")
        .toLowerCase()
        .includes(foodSearch.trim().toLowerCase())
    )
  ).filter((order) =>
    filter === "All"
      ? true
      : order.orderStatus === filter
  );

  // STATUS COLORS

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-500/15 text-green-400 border-green-500/30";

      case "Cancelled":
        return "bg-red-500/15 text-red-400 border-red-500/30";

      case "Pending":
        return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";

      case "Preparing":
        return "bg-orange-500/15 text-orange-400 border-orange-500/30";

      case "Out for Delivery":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";

      default:
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100d10] text-white">


      {/* BACKGROUND ANIMATIONS */}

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
        animate={{ y: [0, -30, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-red-900/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-32">

        {/* PAGE HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative isolate left-1/2 w-screen -translate-x-1/2 -mt-32 mb-14 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(16,13,16,0.25), rgba(16,13,16,0.35), #100d10), url(${myOrdersBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm text-red-400">

            <ShoppingBag size={17} />

            YOUR FOOD JOURNEY

          </span>

          <h1 className="mt-6 text-5xl font-bold md:text-7xl">
            My <span className="text-red-500">Orders</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            View your food orders, track your delivery
            and manage your order history.
          </p>

        </motion.div>

        {/* EMAIL SEARCH */}

        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-12 flex max-w-2xl flex-col gap-4 rounded-3xl border border-white/10 bg-[#191419]/80 p-5 backdrop-blur-xl sm:flex-row"
        >

          <div className="relative flex-1">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={foodSearch}
              onChange={(e) => setFoodSearch(e.target.value)}
              placeholder="Search food name..."
              required
              className="w-full rounded-xl border border-white/10 bg-black/30 py-4 pl-12 pr-4 outline-none transition focus:border-red-500"
            />

          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-700 to-red-500 px-7 py-4 font-bold disabled:opacity-50"
          >

            <Search size={19} />

            Search Food

          </motion.button>

        </motion.form>

        {/* STATISTICS */}

        {searched && !error && (

          <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Total Orders",
                value: orders.length,
                icon: Package,
                color: "text-red-400",
              },
              {
                title: "Active Orders",
                value: orders.filter(
                  (order) =>
                    !["Delivered", "Cancelled"].includes(
                      order.orderStatus
                    )
                ).length,
                icon: Clock,
                color: "text-yellow-400",
              },
              {
                title: "Delivered",
                value: orders.filter(
                  (order) =>
                    order.orderStatus === "Delivered"
                ).length,
                icon: CheckCircle,
                color: "text-green-400",
              },
              {
                title: "Cancelled",
                value: orders.filter(
                  (order) =>
                    order.orderStatus === "Cancelled"
                ).length,
                icon: XCircle,
                color: "text-red-400",
              },
            ].map((stat, index) => {

              const Icon = stat.icon;

              return (

                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-white/10 bg-[#191419]/80 p-6 backdrop-blur-xl"
                >

                  <Icon
                    size={32}
                    className={stat.color}
                  />

                  <h2 className="mt-5 text-4xl font-bold">
                    {stat.value}
                  </h2>

                  <p className="mt-2 text-gray-400">
                    {stat.title}
                  </p>

                </motion.div>

              );
            })}

          </div>

        )}

        {/* FILTER BUTTONS */}

        {searched && !error && (

          <div className="mb-10 flex flex-wrap items-center gap-3">

            {filters.map((item) => (

              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  filter === item
                    ? "border-red-500 bg-red-600 text-white"
                    : "border-white/10 bg-white/5 text-gray-400 hover:border-red-500"
                }`}
              >
                {item}
              </button>

            ))}

            <button
              onClick={() => fetchOrders(activeEmail)}
              disabled={loading}
              className="ml-auto flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-gray-400 hover:text-white disabled:opacity-50"
            >

              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />

              Refresh

            </button>

          </div>

        )}

        {/* LOADING */}

        {loading && (

          <div className="flex min-h-[300px] flex-col items-center justify-center">

            <RefreshCw
              size={45}
              className="animate-spin text-red-500"
            />

            <p className="mt-5 text-gray-400">
              Loading your orders...
            </p>

          </div>

        )}

        {/* ERROR */}

        {!loading && error && (

          <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-10 text-center">

            <AlertCircle
              size={45}
              className="mx-auto mb-5 text-red-400"
            />

            <h2 className="text-2xl font-bold">
              Something Went Wrong
            </h2>

            <p className="mt-3 text-gray-400">
              {error}
            </p>

          </div>

        )}

        {/* ORDER CARDS */}

        {!loading && !error && (

          <motion.div
            layout
            className="grid gap-7 lg:grid-cols-2"
          >

            <AnimatePresence>

              {filteredOrders.map((order) => (

                <motion.article
                  layout
                  key={order._id}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -5 }}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-[#191419]/90 p-7 backdrop-blur-xl"
                >

                  {/* ORDER HEADER */}

                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">

                    <div>

                      <p className="text-sm text-gray-400">
                        Order ID
                      </p>

                      <h3 className="mt-1 text-xl font-bold">
                        #{order._id.slice(-8).toUpperCase()}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        {new Date(
                          order.orderDate || order.createdAt
                        ).toLocaleString("en-IN")}
                      </p>

                    </div>

                    <span
                      className={`rounded-full border px-4 py-2 text-xs font-bold ${getStatusColor(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus}
                    </span>

                  </div>

                  
{/* FOOD ITEMS */}

<div className="space-y-5">

  {order.items.map((item, index) => (

    <motion.div
      key={item._id || index}
      whileHover={{ y: -3 }}
      className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row"
    >

      <img
        src={item.image || item.foodId?.image || "/images/hero-food.jpg"}
        alt={item.foodName}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/images/hero-food.jpg";
        }}
        className="h-36 w-full rounded-2xl object-cover sm:w-36"
      />

      <div className="flex-1">

        <h3 className="text-xl font-bold text-white">
          {item.foodName}
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          Hotel: {item.hotelName || item.foodId?.hotelName || "Not available"}
        </p>

        <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${
          (item.foodType || item.foodId?.foodType) === "Veg"
            ? "bg-green-500/15 text-green-400"
            : (item.foodType || item.foodId?.foodType) === "Non-Veg"
            ? "bg-red-500/15 text-red-400"
            : "bg-white/10 text-gray-400"
        }`}>
          {item.foodType || item.foodId?.foodType || "Type not available"}
        </span>

        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">

          <p className="text-gray-400">
            Quantity:
            <span className="ml-2 font-bold text-white">
              {item.quantity}
            </span>
          </p>

          <p className="text-gray-400">
            Food Price:
            <span className="ml-2 font-bold text-white">
              ₹{Number(item.price ?? (item.quantity > 0 ? item.subtotal / item.quantity : 0)).toFixed(2)}
            </span>
          </p>

        </div>

        <p className="mt-4 font-bold text-red-400">
          Subtotal: ₹{Number(item.subtotal).toFixed(2)}
        </p>

      </div>

    </motion.div>

  ))}

</div>

{/* ORDER SUMMARY */}

<div className="mt-6 space-y-5 rounded-2xl border border-white/10 bg-black/20 p-6">

  <h3 className="text-xl font-bold">
    Order Summary
  </h3>

  <div className="flex justify-between gap-4 text-sm">
    <span className="text-gray-400">Order Date</span>
    <span>
      {new Date(order.orderDate || order.createdAt).toLocaleDateString("en-IN")}
    </span>
  </div>

  <div className="flex justify-between gap-4 text-sm">
    <span className="text-gray-400">Order Time</span>
    <span>
      {new Date(order.orderDate || order.createdAt).toLocaleTimeString("en-IN")}
    </span>
  </div>

  <div className="flex justify-between gap-4 text-sm">
    <span className="text-gray-400">Payment Method</span>
    <span>{order.paymentMethod || "Not available"}</span>
  </div>

  <div className="flex items-center justify-between gap-4 text-sm">
    <span className="text-gray-400">Payment Status</span>

    <span className={`rounded-full px-4 py-2 font-bold ${
      order.paymentStatus?.toLowerCase() === "paid"
        ? "bg-green-500/15 text-green-400"
        : "bg-yellow-500/15 text-yellow-400"
    }`}>
      {order.paymentStatus || "Not available"}
    </span>

  </div>

  <div className="flex items-center justify-between border-t border-white/10 pt-5">

    <span className="font-bold text-gray-300">
      Total Amount
    </span>

    <span className="text-3xl font-bold text-red-400">
      ₹{Number(order.totalAmount).toFixed(2)}
    </span>

  </div>

</div>

{/* ACTION BUTTONS */}

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                    <Link
                      to={`/track-order/${order._id}?email=${encodeURIComponent(order.email || activeEmail)}`}
                      className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-red-500 py-4 font-bold transition hover:opacity-90"
                    >

                      <Truck size={20} />

                      Track Order

                      <ArrowRight size={18} />

                    </Link>

                    {["Pending", "Confirmed"].includes(order.orderStatus) && (

                      <button
                        onClick={() => cancelOrder(order._id)}
                        disabled={cancelling === order._id}
                        className="rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-4 font-semibold text-red-400 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                      >

                        {cancelling === order._id
                          ? "Cancelling..."
                          : "Cancel Order"}

                      </button>

                    )}

                  </div>

                </motion.article>

              ))}

            </AnimatePresence>

          </motion.div>

        )}

        {/* EMPTY ORDERS */}

        {!loading &&
          !error &&
          filteredOrders.length === 0 && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="mx-auto mb-7 flex h-28 w-28 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10"
              >

                <ShoppingBag
                  size={50}
                  className="text-red-400"
                />

              </motion.div>

              <h2 className="text-3xl font-bold">

                {searched
                  ? "No Orders Found"
                  : "Find Your Food Orders"}

              </h2>

              <p className="mx-auto mt-4 max-w-md text-gray-400">

                {searched
                  ? "No orders match your selected filter."
                  : "Search for your ordered food by name."}

              </p>

              <Link
                to="/food-menu"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-red-600 px-8 py-4 font-bold transition hover:bg-red-700"
              >

                Explore Food Menu

                <ArrowRight size={20} />

              </Link>

            </motion.div>

          )}

      </div>

    </main>
  );
}

export default MyOrders;