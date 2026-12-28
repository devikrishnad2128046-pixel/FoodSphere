import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  ArrowUpRight,
  Clock,
  CalendarDays,
} from "lucide-react";

function BlogCard({ blog, index, savedBlogs, toggleSave, handleShare }) {
  const isSaved = savedBlogs.includes(blog.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-[#1b171b] transition duration-300 hover:border-red-500/50 hover:shadow-xl hover:shadow-red-500/10"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
          {blog.category}
        </span>

        <button
          type="button"
          onClick={() => toggleSave(blog.id)}
          aria-label={isSaved ? "Remove saved story" : "Save story"}
          className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition ${
            isSaved
              ? "bg-red-500 text-white"
              : "bg-black/40 text-white hover:bg-red-500"
          }`}
        >
          <Heart size={19} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Content */}
      <div className="p-7">

        <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500">
          <span className="flex items-center gap-2">
            <CalendarDays size={15} className="text-red-400" />
            {blog.date}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={15} className="text-red-400" />
            {blog.read}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold leading-snug text-white transition group-hover:text-red-400">
          {blog.title}
        </h3>

        <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-400">
          {blog.description}
        </p>

        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-6">

          <Link
            to={`/blog/${blog.id}`}
            className="inline-flex items-center gap-2 font-bold text-red-400 transition hover:gap-4"
          >
            Read More
            <ArrowUpRight size={18} />
          </Link>

          <button
            type="button"
            onClick={() => handleShare(blog)}
            aria-label="Share blog"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-red-500 hover:bg-red-500 hover:text-white"
          >
            <Share2 size={17} />
          </button>

        </div>
      </div>
    </motion.article>
  );
}

export default BlogCard;