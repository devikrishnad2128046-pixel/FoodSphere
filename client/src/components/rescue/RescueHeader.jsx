import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Leaf,
  ShoppingCart,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import rescueBg from "../../assets/images/food-rescue-chef.webp";

export default function RescueHeader({
  eyebrow = "FOOD RESCUE",
}) {
  const reduceMotion = useReducedMotion();

  const scrollToFoods = () => {
    document.getElementById("rescue-marketplace")
      ?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
      });
  };

  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#100D10] px-6 py-28 text-white md:px-12">

      {/* BACKGROUND IMAGE */}

      <motion.div
        initial={{ scale: 1 }}
        animate={{
          scale: reduceMotion ? 1 : 1.12,
        }}
        transition={{
          duration: 15,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage: `url(${rescueBg})`,
        }}
      />

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#100D10]/95 via-[#100D10]/65 to-black/20" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#100D10] via-transparent to-black/30" />

      {/* RED GLOW */}

      <motion.div
        animate={{
          opacity: reduceMotion ? 0.15 : [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
        }}
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-red-800/30 blur-[130px]"
      />

      {/* HERO CONTENT */}

      <div className="relative mx-auto w-full max-w-7xl">

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >

          {/* BADGE */}

          <div className="inline-flex items-center gap-3 rounded-full border border-red-400/30 bg-red-500/10 px-5 py-3 backdrop-blur-xl">

            <Leaf size={17} className="text-red-400" />

            <span className="text-xs font-bold tracking-[4px] text-red-300">
              {eyebrow}
            </span>

          </div>

          {/* HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8 text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-8xl"
          >

            Good food deserves

            <span className="mt-2 block bg-gradient-to-r from-red-400 via-red-500 to-rose-600 bg-clip-text text-transparent">
              a second chance.
            </span>

          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 max-w-xl text-base leading-8 text-gray-300 md:text-lg"
          >

            Discover surplus meals from partner hotels
            at affordable rescue prices. Enjoy delicious
            food while helping reduce food waste.

          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >

            <motion.button
              type="button"
              onClick={scrollToFoods}
              whileHover={{ scale: reduceMotion ? 1 : 1.04 }}
              whileTap={{ scale: reduceMotion ? 1 : 0.96 }}
              className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-950/40"
            >

              Explore Rescue Meals

              <ArrowRight size={19} />

            </motion.button>

            <Link
              to="/cart"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:border-red-400/50 hover:bg-red-500/10"
            >

              <ShoppingCart size={19} />

              Open Cart

            </Link>

          </motion.div>

          {/* BOTTOM TAGS */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-12 flex flex-wrap items-center gap-5 text-xs font-semibold tracking-wider text-gray-300"
          >

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              PARTNER HOTELS
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              RESCUE PRICES
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              LESS FOOD WASTE
            </span>

          </motion.div>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}

      <motion.button
        type="button"
        aria-label="Scroll to rescue meals"
        onClick={scrollToFoods}
        animate={{ y: reduceMotion ? 0 : [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: reduceMotion ? 0 : Infinity,
        }}
        style={{
          background: "transparent",
          border: "none",
          boxShadow: "none",
        }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-gray-400"
      >

        <span className="text-[10px] tracking-[3px]">
          SCROLL TO EXPLORE
        </span>

        <ChevronDown size={22} />

      </motion.button>

    </section>
  );
}
