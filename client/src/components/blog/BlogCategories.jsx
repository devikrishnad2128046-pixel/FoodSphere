import React from "react";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Globe, LayoutGrid } from "lucide-react";

const categoryDetails = [
  {
    name: "All",
    description: "Explore all our food stories",
    icon: LayoutGrid,
  },
  {
    name: "Healthy Eating",
    description: "Healthy recipes and nutrition tips",
    icon: Leaf,
  },
  {
    name: "Food Safety",
    description: "Learn about safe food practices",
    icon: ShieldCheck,
  },
  {
    name: "Sustainability",
    description: "Discover a sustainable food future",
    icon: Globe,
  },
];

function BlogCategories({ category, setCategory }) {
  return (
    <section id="categories" className="bg-[#100d10] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="text-sm font-bold tracking-[4px] text-red-400">
            EXPLORE TOPICS
          </p>

          <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
            Explore Our{" "}
            <span className="text-red-400">Categories</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Discover stories, ideas and inspiration from different food
            categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryDetails.map((item, index) => {
            const Icon = item.icon;
            const isActive = category === item.name;

            return (
              <motion.button
                key={item.name}
                type="button"
                onClick={() => {
                  setCategory(item.name);
                  document.getElementById("blogs")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`rounded-3xl border p-8 text-left transition duration-300 ${
                  isActive
                    ? "border-red-500 bg-red-500/10 shadow-lg shadow-red-500/10"
                    : "border-white/10 bg-[#1b171b] hover:border-red-500/50"
                }`}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {item.name === "All" ? "All Stories" : item.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {item.description}
                </p>

                <div className="mt-6 text-sm font-semibold text-red-400">
                  Explore Category →
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default BlogCategories;