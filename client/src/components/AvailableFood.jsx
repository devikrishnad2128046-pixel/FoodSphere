import React, { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

const foods = [
  {
    id: 1,
    type: "Non-Vegetarian",
    category: "SAVOURY MEAL",
    name: "Herb Chicken Bowl",
    description:
      "Freshly prepared chicken, seasonal vegetables and wholesome ingredients.",
    price: "$6.50",
    oldPrice: "$10.00",
    image: "/images/grain-bowl.jpg",
    discount: "SAVE 40%",
  },
  {
    id: 2,
    type: "Bakery",
    category: "BAKERY BOX",
    name: "Pastry & Breakfast Box",
    description:
      "A selection of freshly baked pastries, desserts and breakfast treats.",
    price: "$7.20",
    oldPrice: "$12.00",
    image: "/images/pastry-box.jpg",
    discount: "SAVE 40%",
  },
  {
    id: 3,
    type: "Vegetarian",
    category: "CHEF SPECIAL",
    name: "Garden Paneer Bowl",
    description:
      "A nourishing bowl with fresh vegetables, paneer and vibrant grains.",
    price: "$8.40",
    oldPrice: "$14.00",
    image: "/images/hero-food.jpg",
    discount: "SAVE 40%",
  },
];

const filters = [
  "All Meals",
  "Vegetarian",
  "Non-Vegetarian",
  "Bakery & Pastry",
];

function AvailableFood() {
  const [activeFilter, setActiveFilter] = useState("All Meals");
  const { addToCart } = useCart();

  const filteredFoods = foods.filter((food) => {
    if (activeFilter === "All Meals") return true;
    if (activeFilter === "Bakery & Pastry") return food.type === "Bakery";
    return food.type === activeFilter;
  });

  return (
    <section
      id="available-food"
      className="w-full bg-[#100D10] px-5 py-16 text-white sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-9">
          <p className="mb-3 text-[11px] font-bold tracking-[2.5px] text-red-400">
            LESS FOOD WASTE · MORE GOOD
          </p>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Currently Available Food
              </h2>
              <p className="mt-3 text-sm text-gray-400">
                Choose your favourite meals from our partner hotels.
              </p>
            </div>

            <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400">
              48 Partner Hotels
            </span>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`rounded-full px-5 py-3 text-xs font-semibold transition-all duration-300 ${
                activeFilter === item
                  ? "bg-[#b52125] text-white shadow-lg shadow-red-950/30"
                  : "border border-white/15 text-gray-300 hover:border-red-500 hover:bg-[#b52125]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFoods.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#191417] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/75 px-3 py-2 text-[10px] font-bold tracking-wider text-white">
                    {food.type.toUpperCase()}
                  </span>

                  <span className="absolute bottom-4 left-4 rounded-md bg-red-600 px-3 py-2 text-[10px] font-bold text-white">
                    {food.discount} · AVAILABLE
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold transition-colors group-hover:text-red-400">
                    {food.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-xs leading-6 text-gray-400">
                    {food.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="text-xl font-extrabold text-white">
                      {food.price}
                    </span>

                    <span className="text-xs text-gray-500 line-through">
                      {food.oldPrice}
                    </span>

                    <span className="ml-auto text-[10px] font-semibold text-green-400">
                      PICKUP TODAY
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[11px] text-gray-400">
                      ◷ PICKUP
                    </span>

                    <button
                      onClick={() => {
                        addToCart(food);
                        alert(`${food.name} added to cart!`);
                      }}
                      className="rounded-lg bg-[#b52125] px-5 py-2.5 text-xs font-bold transition-all duration-300 hover:bg-red-600"
                    >
                      Add to Cart +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-400">
            No food items available in this category.
          </p>
        )}
      </div>
    </section>
  );
}

export default AvailableFood;