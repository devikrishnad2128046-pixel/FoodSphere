import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, CalendarDays } from "lucide-react";

function FeaturedBlog({ featuredBlog }) {
  if (!featuredBlog) return null;

  return (
    <section className="bg-[#100d10] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-bold tracking-[3px] text-red-400">
            EDITOR'S PICK
          </span>

          <h2 className="mt-5 text-3xl font-black text-white md:text-5xl">
            Featured <span className="text-red-400">Story</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid overflow-hidden rounded-[30px] border border-white/10 bg-[#1b171b] lg:grid-cols-2"
        >
          <div className="group relative min-h-[300px] overflow-hidden lg:min-h-[450px]">
            <img
              src={featuredBlog.image}
              alt={featuredBlog.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">

            <span className="w-fit rounded-full bg-red-500/10 px-4 py-2 text-xs font-bold text-red-400">
              {featuredBlog.category}
            </span>

            <h3 className="mt-6 text-3xl font-black leading-tight text-white md:text-4xl">
              {featuredBlog.title}
            </h3>

            <p className="mt-5 leading-8 text-gray-400">
              {featuredBlog.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <CalendarDays size={16} className="text-red-400" />
                {featuredBlog.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} className="text-red-400" />
                {featuredBlog.read}
              </span>
            </div>

            <Link
              to={`/blog/${featuredBlog.id}`}
              className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
            >
              Read Full Story
              <ArrowUpRight size={20} />
            </Link>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default FeaturedBlog;