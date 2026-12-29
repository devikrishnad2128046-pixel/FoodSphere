import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PackageCheck,
  XCircle,
  ShoppingBag,
  Hotel,
  CalendarDays,
  Clock,
  CreditCard,
  ArrowRight,
  Leaf,
  Drumstick
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useRescue } from "../context/RescueContext";

export default function MyRescueOrders() {
  const { orders, cancelOrder } = useRescue();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100D10] text-white">

      <Navbar />

      {/* BACKGROUND ANIMATION */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-700/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-32">

        {/* PAGE HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-red-400">
            <ShoppingBag size={18} />
            RESCUE HISTORY
          </span>

          <h1 className="mt-6 text-5xl font-black md:text-7xl">
            My Rescue <span className="text-red-500">Orders</span>
          </h1>

          <p className="mt-5 text-gray-400">
            View, track and manage your rescued food orders.
          </p>

        </motion.div>

        {/* EMPTY ORDERS */}

        {!orders.length ? (

          <div className="rounded-3xl border border-white/10 bg-[#191417] p-12 text-center">

            <ShoppingBag
              size={60}
              className="mx-auto text-red-400"
            />

            <h2 className="mt-6 text-3xl font-bold">
              No Rescue Orders Yet
            </h2>

            <p className="mt-3 text-gray-400">
              Explore delicious rescue meals and place your first order.
            </p>

            <Link
              to="/food-rescue"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-bold"
            >
              Explore Rescue Foods
              <ArrowRight size={18} />
            </Link>

          </div>

        ) : (

          <div className="space-y-8">

            {orders.map((order, index) => {

              const items = order.items || [];

              const total = items.reduce(
                (sum, item) =>
                  sum + Number(item.rescuePrice) * Number(item.quantity),
                0
              );

              const orderDate = new Date(order.createdAt);

              return (

                <motion.article
                  key={order.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-3xl border border-white/10 bg-[#191417] p-6 shadow-xl md:p-8"
                >

                  {/* ORDER HEADER */}

                  <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">

                    <div>
                      <p className="text-sm text-gray-400">
                        Order ID
                      </p>

                      <h2 className="mt-2 text-xl font-bold">
                        {order.id}
                      </h2>
                    </div>

                    <span className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 font-bold text-red-400">
                      {order.status}
                    </span>

                  </div>

                  {/* FOOD DETAILS */}

                  <div className="space-y-5">

                    {items.map((item, itemIndex) => (

                      <motion.div
                        key={item.id || itemIndex}
                        whileHover={{ y: -4 }}
                        className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black/20 p-5 md:flex-row"
                      >

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.foodName}
                            className="h-48 w-full rounded-2xl object-cover md:w-48"
                          />
                        ) : (
                          <div className="flex h-48 w-full items-center justify-center rounded-2xl bg-red-500/10 md:w-48">
                            <ShoppingBag size={40} className="text-red-400" />
                          </div>
                        )}

                        <div className="flex-1">

                          <h2 className="text-2xl font-bold">
                            {item.foodName}
                          </h2>

                          <p className="mt-3 flex items-center gap-2 text-gray-400">
                            <Hotel size={18} />
                            {item.hotelName || order.pickupSlot?.hotelName || "Not available"}
                          </p>

                          {/* FOOD TYPE */}

                          <span className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                            item.foodType === "Veg"
                              ? "bg-green-500/15 text-green-400"
                              : item.foodType === "Non-Veg"
                              ? "bg-red-500/15 text-red-400"
                              : "bg-white/10 text-gray-400"
                          }`}>

                            {item.foodType === "Veg" && <Leaf size={15} />}
                            {item.foodType === "Non-Veg" && <Drumstick size={15} />}

                            {item.foodType || "Type not available"}

                          </span>

                          <div className="mt-5 grid grid-cols-2 gap-4">

                            <div>
                              <p className="text-sm text-gray-500">
                                Quantity
                              </p>
                              <p className="mt-1 text-xl font-bold">
                                {item.quantity}
                              </p>
                            </div>

                            <div>
                              <p className="text-sm text-gray-500">
                                Food Price
                              </p>
                              <p className="mt-1 text-xl font-bold text-red-400">
                                ₹{Number(item.rescuePrice).toFixed(2)}
                              </p>
                            </div>

                          </div>

                          <p className="mt-5 font-bold text-red-400">
                            Subtotal: ₹{(Number(item.rescuePrice) * Number(item.quantity)).toFixed(2)}
                          </p>

                        </div>

                      </motion.div>

                    ))}

                  </div>

                  {/* ORDER SUMMARY */}

                  <div className="mt-7 space-y-5 rounded-2xl border border-white/10 bg-black/20 p-6">

                    <h3 className="text-2xl font-bold">
                      Order Summary
                    </h3>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="flex items-center gap-2 text-gray-400">
                        <CalendarDays size={18} />
                        Order Date
                      </span>

                      <span>
                        {orderDate.toLocaleDateString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="flex items-center gap-2 text-gray-400">
                        <Clock size={18} />
                        Order Time
                      </span>

                      <span>
                        {orderDate.toLocaleTimeString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 text-sm">
                      <span className="flex items-center gap-2 text-gray-400">
                        <CreditCard size={18} />
                        Payment Method
                      </span>

                      <span className="text-right">
                        {order.paymentMethod || "Not available"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-sm">

                      <span className="text-gray-400">
                        Payment Status
                      </span>

                      <span className="rounded-full bg-yellow-500/10 px-4 py-2 font-bold text-yellow-400">

                        {order.paymentStatus ||
                          (order.paymentMethod === "Simulated card payment"
                            ? "Simulated payment"
                            : order.paymentMethod === "Pay at hotel pickup"
                            ? "Payment at pickup"
                            : "Not available")}

                      </span>

                    </div>

                    <div className="flex justify-between border-t border-white/10 pt-5">

                      <span className="text-lg font-bold">
                        Total Amount
                      </span>

                      <span className="text-3xl font-black text-red-400">
                        ₹{total.toFixed(2)}
                      </span>

                    </div>

                  </div>

                  {/* ACTION BUTTONS */}

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row">

                    <Link
                      to={`/rescue-track/${order.id}`}
                      className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-red-500 py-4 font-bold transition hover:opacity-90"
                    >
                      <PackageCheck size={20} />
                      Track Order
                      <ArrowRight size={18} />
                    </Link>

                    {["Reserved", "Confirmed"].includes(order.status) && (

                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm("Cancel this reservation?")) {
                            cancelOrder(order.id);
                          }
                        }}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-4 font-bold text-red-400 transition hover:bg-red-600 hover:text-white"
                      >
                        <XCircle size={20} />
                        Cancel Reservation
                      </button>

                    )}

                  </div>

                </motion.article>

              );

            })}

          </div>

        )}

      </div>

    </main>
  );
}
