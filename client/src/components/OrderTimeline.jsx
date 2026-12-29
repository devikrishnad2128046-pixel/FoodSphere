import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  CheckCircle,
  ChefHat,
  Package,
  Truck,
  Home,
  XCircle,
  Check,
} from "lucide-react";

const steps = [
  {
    status: "Pending",
    title: "Order Placed",
    description: "Your order has been received.",
    icon: ShoppingBag,
  },
  {
    status: "Confirmed",
    title: "Order Confirmed",
    description: "The restaurant has confirmed your order.",
    icon: CheckCircle,
  },
  {
    status: "Preparing",
    title: "Preparing Food",
    description: "Your delicious food is being prepared.",
    icon: ChefHat,
  },
  {
    status: "Ready for Delivery",
    title: "Ready for Delivery",
    description: "Your food is packed and ready.",
    icon: Package,
  },
  {
    status: "Out for Delivery",
    title: "Out for Delivery",
    description: "Your food is on the way.",
    icon: Truck,
  },
  {
    status: "Delivered",
    title: "Delivered",
    description: "Enjoy your delicious meal!",
    icon: Home,
  },
];

function OrderTimeline({
  orderStatus = "Pending",
  statusHistory = [],
}) {
  const currentStep = steps.findIndex(
    (step) => step.status === orderStatus
  );

  const progress = Math.max(
    0,
    Math.round(
      (currentStep / (steps.length - 1)) * 100
    )
  );

  if (orderStatus === "Cancelled") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-red-500/30 bg-red-500/10 p-10 text-center"
      >
        <XCircle
          size={65}
          className="mx-auto mb-5 text-red-500"
        />

        <h2 className="text-2xl font-bold text-red-400">
          Order Cancelled
        </h2>

        <p className="mt-3 text-gray-400">
          Your order has been cancelled successfully.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#191419]/80 p-6 text-white backdrop-blur-xl md:p-10">

      {/* HEADER */}

      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold tracking-widest text-red-400">
          LIVE ORDER STATUS
        </p>

        <h2 className="text-3xl font-bold">
          Track Your Order
        </h2>

        <p className="mt-2 text-gray-400">
          Follow your food from kitchen to doorstep.
        </p>
      </div>

      {/* PROGRESS BAR */}

      <div className="mb-12">

        <div className="mb-3 flex justify-between text-sm">

          <span className="text-gray-400">
            Order Progress
          </span>

          <span className="font-bold text-red-400">
            {progress}%
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-red-700 to-red-400"
          />

        </div>
      </div>

      {/* ORDER TIMELINE */}

      <div className="relative">

        {steps.map((step, index) => {
          const Icon = step.icon;

          const completed = index < currentStep;
          const active = index === currentStep;

          const history = statusHistory.find(
            (item) => item.status === step.status
          );

          return (
            <motion.div
              key={step.status}
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.12 }}
              className="relative flex gap-5 pb-10 last:pb-0"
            >

              {/* CONNECTING LINE */}

              {index !== steps.length - 1 && (
                <div
                  className={`absolute left-[27px] top-14 h-[calc(100%-56px)] w-[2px] ${
                    completed
                      ? "bg-green-500"
                      : "bg-white/10"
                  }`}
                />
              )}

              {/* STATUS ICON */}

              <motion.div
                animate={
                  active
                    ? {
                        boxShadow: [
                          "0 0 0px #ef4444",
                          "0 0 25px #ef4444",
                          "0 0 0px #ef4444",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 2,
                  repeat: active ? Infinity : 0,
                }}
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${
                  completed
                    ? "border-green-500 bg-green-500/20 text-green-400"
                    : active
                    ? "border-red-500 bg-red-600 text-white"
                    : "border-white/10 bg-[#211b21] text-gray-500"
                }`}
              >

                {completed ? (
                  <Check size={25} />
                ) : (
                  <Icon size={25} />
                )}

              </motion.div>

              {/* STATUS DETAILS */}

              <div className="flex-1 pt-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h3
                    className={`text-lg font-bold ${
                      active
                        ? "text-red-400"
                        : completed
                        ? "text-green-400"
                        : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {active && (
                    <motion.span
                      animate={{
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                      className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400"
                    >
                      CURRENT STATUS
                    </motion.span>
                  )}

                  {completed && (
                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                      COMPLETED
                    </span>
                  )}

                </div>

                <p className="mt-2 text-sm text-gray-400">
                  {step.description}
                </p>

                {history?.updatedAt && (
                  <p className="mt-2 text-xs text-gray-500">
                    {new Date(
                      history.updatedAt
                    ).toLocaleString()}
                  </p>
                )}

              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default OrderTimeline;