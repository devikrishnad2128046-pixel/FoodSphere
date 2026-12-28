import React from "react";
import { motion } from "framer-motion";
import BlogCard from "./BlogCard";

function BlogList({ blogs, savedBlogs, toggleSave, handleShare }) {
  return (
    <section id="blogs" className="bg-[#100d10] px-6 pb-24 pt-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="text-sm font-bold tracking-[4px] text-red-400">
            THE LATEST FROM FOODSPHERE
          </p>

          <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
            Discover Our{" "}
            <span className="text-red-400">Stories</span>
          </h2>

          <p className="mt-4 text-gray-400">
            Explore our latest food stories, tips and inspiration.
          </p>
        </div>

        {blogs.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                index={index}
                savedBlogs={savedBlogs}
                toggleSave={toggleSave}
                handleShare={handleShare}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-[#1b171b] px-6 py-20 text-center"
          >
            <h3 className="text-2xl font-bold text-white">
              No Stories Found
            </h3>

            <p className="mt-3 text-gray-400">
              Try searching with another keyword or choose a different category.
            </p>
          </motion.div>
        )}

      </div>
    </section>
  );
}

export default BlogList;