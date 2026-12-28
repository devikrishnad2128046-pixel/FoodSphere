import React from "react";
import { motion } from "framer-motion";

function BlogHero({ featuredBlog }) {
  return (
    <section className="relative min-h-[650px] flex items-center overflow-hidden px-6 pt-28">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={featuredBlog?.image || "/images/hero-food.jpg"}
          alt="Food inspiration"
          className="w-full h-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#100d10] via-[#100d10]/90 to-[#100d10]/50" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#100d10] via-transparent to-transparent" />
      </div>

      {/* Background Glow */}
      <div className="absolute -left-32 top-20 w-96 h-96 bg-red-600/20 blur-[130px] rounded-full" />

      <div className="absolute right-0 top-40 w-80 h-80 bg-orange-500/10 blur-[120px] rounded-full" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-7xl mx-auto w-full"
      >

        <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-5 py-3 text-xs font-semibold tracking-[3px] text-red-400">
          ✦ FOODSPHERE JOURNAL
        </span>

        <h1 className="mt-8 max-w-4xl text-5xl sm:text-6xl lg:text-8xl font-black leading-tight">
          Stories That

          <span className="block bg-gradient-to-r from-red-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
            Inspire Your Taste.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base md:text-lg leading-8 text-gray-300">
          Discover delicious recipes, healthy lifestyle ideas, food safety
          knowledge and inspiring stories that make every meal meaningful.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">

          <a
            href="#blogs"
            className="rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 font-bold shadow-lg shadow-red-500/20 transition hover:-translate-y-1 hover:shadow-red-500/40"
          >
            Explore Stories →
          </a>

          <a
            href="#categories"
            className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold backdrop-blur-md transition hover:border-red-400 hover:bg-red-500/10"
          >
            Explore Categories
          </a>

        </div>

        {/* Statistics */}
        <div className="mt-16 flex flex-wrap gap-12 border-t border-white/10 pt-8">

          <div>
            <h3 className="text-3xl font-bold text-red-400">20+</h3>
            <p className="mt-1 text-sm text-gray-400">Food Stories</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-red-400">3</h3>
            <p className="mt-1 text-sm text-gray-400">Categories</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-red-400">100%</h3>
            <p className="mt-1 text-sm text-gray-400">Food Inspiration</p>
          </div>

        </div>

      </motion.div>
    </section>
  );
}

export default BlogHero;