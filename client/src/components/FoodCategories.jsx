import React from "react";
import { motion } from "framer-motion";
import { Leaf, Drumstick, ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Vegetarian Food",
    description: "Fresh, healthy and delicious plant-based meals.",
    image: "/images/vegetarian-food-bg.jpg",
    label: "100% VEG",
    icon: Leaf,
    color: "from-green-500/30",
  },
  {
    title: "Non-Vegetarian Food",
    description: "Delicious meals prepared with fresh ingredients.",
    image: "/images/non-vegetarian-food-bg.jpg",
    label: "NON VEG",
    icon: Drumstick,
    color: "from-red-500/30",
  },
];

function FoodCategories() {
  return (
    <section className="bg-[#100d10] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <p className="font-bold tracking-[4px] text-red-400">
            EXPLORE OUR MENU
          </p>

          <h2 className="mt-5 text-4xl font-black text-white md:text-6xl">
            Choose Your{" "}
            <span className="text-red-400">Favourite</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Explore our delicious collection of vegetarian and
            non-vegetarian food.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[400px] overflow-hidden rounded-[30px] border border-white/10 bg-cover bg-center shadow-2xl shadow-black/30"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div
                  role="img"
                  aria-label={item.title}
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                />

                <div className={`absolute inset-0 bg-gradient-to-t ${item.color} via-black/60 from-black/85 to-black/20`} />

                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">

                  <span className="mb-5 w-fit rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                    {item.label}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-md">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-3xl font-black text-white md:text-4xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm leading-7 text-gray-200">
                    {item.description}
                  </p>

                  <a
                    href="#available-food"
                    className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-red-500 px-7 py-4 font-bold text-white transition hover:bg-orange-500"
                  >
                    Explore Food
                    <ArrowRight size={19} />
                  </a>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FoodCategories;
