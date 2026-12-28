import React from "react";
import { Search, SlidersHorizontal, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

function BlogSearch({
  search,
  setSearch,
  sortOrder,
  setSortOrder,
  showSaved,
  setShowSaved,
}) {
  return (
    <section className="bg-[#100d10] px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Search */}
          <div className="relative w-full lg:max-w-xl">
            <Search
              size={21}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food stories..."
              className="w-full rounded-full border border-white/10 bg-[#1b171b] py-5 pl-14 pr-6 text-white outline-none transition placeholder:text-gray-500 focus:border-red-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={() => setShowSaved(!showSaved)}
              className={`flex items-center gap-2 rounded-full border px-6 py-4 font-semibold transition ${
                showSaved
                  ? "border-red-500 bg-red-500 text-white"
                  : "border-white/10 bg-[#1b171b] text-gray-300 hover:border-red-500"
              }`}
            >
              <Bookmark size={18} />
              Saved Stories
            </button>

            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#1b171b] px-5">
              <SlidersHorizontal size={18} className="text-red-400" />

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-transparent py-4 text-sm font-semibold text-white outline-none"
              >
                <option value="latest" className="bg-[#1b171b]">
                  Latest First
                </option>

                <option value="oldest" className="bg-[#1b171b]">
                  Oldest First
                </option>

                <option value="az" className="bg-[#1b171b]">
                  A - Z
                </option>
              </select>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default BlogSearch;