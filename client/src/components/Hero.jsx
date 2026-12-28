
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function Hero() {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#100d10] px-5 pb-24 pt-32 text-white sm:px-8 lg:pt-36">

      

      {/* Background Effects */}
        <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('../src/assets/images/Moody Steaming Salad Bowl Banner.png')" }}
      />

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-red-700/20 blur-[120px]"
      />

      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-red-900/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={item}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>

            <span className="text-[10px] font-bold tracking-[2px] text-red-200 sm:text-xs">
              48 PARTNER HOTELS · LIVE FOOD RESCUE
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]"
          >
            Good Food.
            <br />

            <span className="bg-gradient-to-r from-[#ff7777] via-[#ff343f] to-[#bd1528] bg-clip-text text-transparent">
              Better Living.
            </span>

            <br />

            <span className="text-white">
              Brighter Future.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-sm leading-8 text-gray-400 sm:text-base"
          >
            Discover delicious meals from trusted partner hotels.
            Order your favourite food, enjoy amazing deals and help
            save perfectly good food from going to waste.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              to="/food-menu"
              className="group rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-950/40 transition duration-300 hover:-translate-y-1 hover:shadow-red-700/30"
            >
              Explore Available Meals
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            <Link
              to="/about"
              className="rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-bold text-white backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-red-400 hover:bg-red-500/10 hover:text-red-300"
            >
              Discover Our Mission
            </Link>
          </motion.div>

          {/* Search */}
          <motion.div
            variants={item}
            className="mt-10 flex max-w-xl items-center gap-2 rounded-2xl border border-white/10 bg-[#1c1519]/90 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl"
          >
            <span className="pl-3 text-xl text-red-400">⌕</span>

            <input
              type="text"
              placeholder="Search delicious food..."
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-gray-500"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  window.location.href = "/food-menu";
                }
              }}
            />

            <Link
              to="/food-menu"
              className="rounded-xl bg-[#d92736] px-6 py-3 text-sm font-bold transition hover:bg-red-600"
            >
              Search
            </Link>
          </motion.div>

          {/* Bottom Features */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs text-gray-400"
          >
            <span>✓ Fresh Meals</span>
            <span>✓ Trusted Hotels</span>
            <span>✓ Less Food Waste</span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl lg:ml-auto"
        >

          {/* Decorative Ring */}
          <div className="absolute -inset-5 rounded-[40px] border border-red-500/10" />

          {/* Main Image */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
            className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[#24171b] p-3 shadow-2xl shadow-red-950/40"
          >
            <div className="relative overflow-hidden rounded-[23px]">
              <img
                src="/images/hero-food.jpg"
                alt="Delicious fresh restaurant food"
                className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[450px] lg:h-[490px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                <span className="inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-500/15 px-4 py-2 text-[10px] font-bold tracking-widest text-green-300">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  FRESH FOOD AVAILABLE
                </span>

                <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                  Made With Love.
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  Delicious meals · Better future
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-3 top-10 rounded-2xl border border-white/10 bg-[#21171b]/95 p-5 shadow-2xl backdrop-blur-xl sm:-left-12"
          >
            <p className="text-[10px] font-semibold tracking-wider text-gray-400">
              MEALS RESCUED
            </p>

            <h3 className="mt-2 text-2xl font-black text-white">
              12,480+
            </h3>

            <p className="mt-1 text-[10px] text-green-400">
              Making a difference
            </p>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute -right-2 bottom-16 rounded-2xl border border-white/10 bg-[#21171b]/95 p-5 shadow-2xl backdrop-blur-xl sm:-right-10"
          >
            <p className="text-[10px] font-semibold tracking-wider text-gray-400">
              FOOD SAVED
            </p>

            <h3 className="mt-2 text-2xl font-black text-green-400">
              68.4%
            </h3>

            <p className="mt-1 text-[10px] text-gray-400">
              Less food waste
            </p>
          </motion.div>

          {/* Decorative Circle */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-9 left-1/2 h-16 w-16 rounded-full border border-dashed border-red-400/40"
          />
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[3px] text-gray-500 md:flex"
      >
        SCROLL TO EXPLORE
        <span className="h-7 w-px bg-gradient-to-b from-red-400 to-transparent" />
      </motion.div>
    </section>
  );
}

export default Hero;
