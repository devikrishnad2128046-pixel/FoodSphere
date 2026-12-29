import React from "react";
import AvailableFood from "../components/AvailableFood";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";

// Background Image
import menuBg from "../assets/images/menu-bg.png";

function FoodMenu() {
  return (
    <main className="min-h-screen bg-[#100D10] text-white">

      {/* HERO SECTION */}

      <section className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pb-12 pt-24 text-center">

        {/* ANIMATED BACKGROUND IMAGE */}

        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 2,
            ease: "easeOut",
          }}
          className="pointer-events-none absolute inset-0 -z-30 h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${menuBg})`,
          }}
        />

        {/* DARK RED OVERLAY */}

        <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-[#21070e]/30 via-black/20 to-[#21070e]/20" />

        {/* BOTTOM GRADIENT */}

        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#100D10] via-transparent to-black/10" />

        {/* LEFT RED GLOW */}

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-red-600 blur-[140px]"
        />

        {/* RIGHT RED GLOW */}

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-24 bottom-20 -z-10 h-96 w-96 rounded-full bg-red-700 blur-[150px]"
        />

        {/* HERO CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="relative z-10 mx-auto max-w-4xl"
        >

          {/* PREMIUM BADGE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.3,
              duration: 0.6,
            }}
            className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-5 py-3 text-xs font-bold tracking-[3px] text-red-300 backdrop-blur-md"
          >

            <Sparkles size={16} />

            DISCOVER DELICIOUS FOOD

          </motion.div>

          {/* HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="text-5xl font-black leading-tight drop-shadow-2xl sm:text-7xl lg:text-8xl"
          >

            Explore Our

            <br />

            <span className="bg-gradient-to-r from-red-500 via-[#ff7777] to-red-600 bg-clip-text text-transparent">

              Food Menu

            </span>

          </motion.h1>

          {/* DECORATIVE LINE */}

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{
              delay: 0.8,
              duration: 0.8,
            }}
            className="mx-auto mt-5 h-1 rounded-full bg-gradient-to-r from-transparent via-red-500 to-transparent"
          />

          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 0.7,
            }}
            className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-200 sm:text-lg"
          >

            Discover delicious meals, fresh ingredients and amazing food
            choices from our partner hotels.

          </motion.p>

          {/* EXPLORE FOOD BUTTON */}

          <motion.a
            href="#menu-food-items"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
              duration: 0.6,
            }}
            whileHover={{
              scale: 1.06,
              boxShadow: "0px 0px 45px rgba(239,68,68,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-red-400 px-9 py-4 font-bold text-white shadow-[0_0_35px_rgba(239,68,68,0.3)]"
          >

            Explore Delicious Food

            <ChevronDown size={20} />

          </motion.a>

          {/* ANIMATED SCROLL ICON */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-10 flex justify-center text-red-400"
          >

            <ChevronDown size={28} />

          </motion.div>

        </motion.div>

      </section>

      {/* =================================
          ALL FOOD ITEMS WITH IMAGES
      ================================= */}

      <div id="menu-food-items">

        <AvailableFood />

      </div>

      {/* FOOTER */}

      <Footer />

    </main>
  );
}

export default FoodMenu;