import React from "react";
import { motion } from "framer-motion";

const impactData = [
  {
    number: "01",
    title: "TOTAL FOOD SAVED",
    value: "12,480",
    unit: "kg",
    description:
      "Surplus food rescued and redirected to diners instead of being wasted.",
    icon: "🌱",
  },
  {
    number: "02",
    title: "MONEY SAVED",
    value: "$94,320",
    unit: "",
    description: "Saved by diners through affordable Food Rescue discounts.",
    icon: "💰",
  },
  {
    number: "03",
    title: "PARTNER HOTELS",
    value: "48",
    unit: "",
    description: "Local hotel partners helping create a sustainable future.",
    icon: "🏨",
  },
  {
    number: "04",
    title: "MEALS RECOVERED",
    value: "68.4",
    unit: "%",
    description: "Kitchen surplus recovery progress across our food network.",
    icon: "♻️",
  },
];

function Impact() {
  return (
    <section
      id="impact"
      className="relative isolate overflow-hidden bg-[#10070a] px-5 py-24 text-white sm:px-8 lg:px-12"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('../src/assets/images/Moody Steaming Salad Bowl Banner.png')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#10070a]/85 via-[#22070d]/90 to-[#10070a]/95" />

      {/* Decorative Glow */}
      <div className="absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-red-600/15 blur-[120px]" />
      <div className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-red-500/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-red-300 backdrop-blur-xl">
            🌿 FOOD WITH A BIGGER PURPOSE
          </span>

          <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Measured impact across{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">
              every rescued meal
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            Every meal saved makes a difference. Together, we're reducing food
            waste, supporting communities and creating a better future.
          </p>
        </motion.div>

        {/* Impact Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {impactData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-red-400/25 bg-[#260d13]/70 p-7 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-red-400/70 hover:shadow-[0_15px_45px_rgba(239,40,60,0.18)]"
            >
              <span className="absolute right-5 top-4 text-5xl font-black text-white/[0.04]">
                {item.number}
              </span>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-300/20 bg-gradient-to-br from-red-500 to-red-800 text-3xl shadow-lg shadow-red-600/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                {item.icon}
              </div>

              <p className="mt-8 text-xs font-bold tracking-[0.16em] text-gray-400">
                {item.title}
              </p>

              <h3 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {item.value}
                <span className="ml-1 text-red-400">{item.unit}</span>
              </h3>

              <div className="my-6 h-px w-full bg-gradient-to-r from-red-500/60 to-transparent" />

              <p className="min-h-[72px] text-sm leading-6 text-gray-300">
                {item.description}
              </p>

              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-red-600/10 blur-3xl transition-all duration-500 group-hover:bg-red-500/30" />
            </motion.div>
          ))}
        </div>

        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 rounded-3xl border border-red-400/25 bg-[#210b11]/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-1 items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-500/15 text-3xl">
                🎯
              </div>

              <div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  Quarterly Surplus Recovery Goal
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  Our mission is to rescue more food this quarter.
                </p>
              </div>
            </div>

            <div className="flex-[1.5]">
              <div className="mb-4 flex items-center justify-between gap-3 text-sm">
                <span className="font-semibold text-red-300">
                  Goal Progress
                </span>
                <span className="font-bold text-white">69.3%</span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "69.3%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-orange-400 shadow-[0_0_20px_rgba(239,40,60,0.5)]"
                />
              </div>

              <div className="mt-3 flex justify-between text-xs text-gray-400 sm:text-sm">
                <span>12,480 kg rescued</span>
                <span>18,000 kg goal</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center text-sm font-medium tracking-wide text-gray-400"
        >
          GOOD FOOD SHOULD NEVER GO TO WASTE.
          <span className="ml-2 text-red-400">❤️</span>
        </motion.p>
      </div>
    </section>
  );
}

export default Impact;