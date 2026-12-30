import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Search,
  ShoppingCart,
  ArrowRight,
  CheckCircle,
  Leaf,
  Drumstick,
  Utensils,
} from "lucide-react";

import { useCart } from "../context/CartContext";

// FRONTEND FOOD DATA
import foods from "../data/foods";

const filters = [
  "All Meals",
  "Vegetarian",
  "Non-Vegetarian",
  "Bakery & Pastry",
];

function AvailableFood({ limit }) {
  const { addToCart } = useCart();

  const [activeFilter, setActiveFilter] =
    useState("All Meals");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [addedFood, setAddedFood] =
    useState(null);


  // FILTER AND SEARCH FOODS

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.foodName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesFilter = true;

    if (activeFilter === "Vegetarian") {
      matchesFilter = food.foodType === "Veg";
    }

    if (activeFilter === "Non-Vegetarian") {
      matchesFilter = food.foodType === "Non-Veg";
    }

    if (activeFilter === "Bakery & Pastry") {
      matchesFilter = food.category === "Bakery";
    }

    return matchesSearch && matchesFilter;
  });

  const displayedFoods = limit
    ? filteredFoods.slice(0, limit)
    : filteredFoods;

  // ADD TO CART

  const handleAddToCart = (food) => {
    addToCart({
      id: food.id,
      name: food.foodName,
      foodName: food.foodName,
      foodType: food.foodType,
      category: food.category,
      description: food.description,
      price: food.price,
      image: food.image,
      availableQuantity: food.quantity,
    });

    setAddedFood(food.id);

    setTimeout(() => {
      setAddedFood(null);
    }, 1800);
  };

  return (
    <section className="relative overflow-hidden bg-[#100D10] px-6 py-24 text-white">

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-red-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold tracking-[3px] text-red-400">

            <Utensils size={15} />

            FRESH & DELICIOUS

          </span>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl">

            Explore Our{" "}

            <span className="text-red-500">
              Delicious Foods
            </span>

          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Discover freshly prepared meals, healthy choices
            and delicious food for every craving.
          </p>

        </motion.div>

        {/* SEARCH BAR */}

        <div className="relative mx-auto mb-8 max-w-xl">

          <Search
            size={21}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-red-400"
          />

          <input
            type="text"
            placeholder="Search your favourite food..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full rounded-full border border-white/10 bg-[#191417] py-4 pl-14 pr-5 text-white outline-none transition focus:border-red-500"
          />

        </div>

        {/* CATEGORY FILTERS */}

        <div className="mb-12 flex flex-wrap justify-center gap-3">

          {filters.map((filter) => (

            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "border-red-500 bg-red-600 text-white shadow-lg shadow-red-900/30"
                  : "border-white/10 bg-[#191417] text-gray-400 hover:border-red-500 hover:text-white"
              }`}
            >

              {filter}

            </button>

          ))}

        </div>

        {/* FOOD COUNT */}

        <div className="mb-6 flex items-center justify-between">

          <p className="text-sm text-gray-400">

            Showing{" "}

            <span className="font-bold text-red-400">
              {displayedFoods.length}
            </span>{" "}

            delicious meals

          </p>

          <span className="flex items-center gap-2 text-sm text-green-400">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

            Frontend Menu

          </span>

        </div>

        {/* FOOD CARDS */}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {displayedFoods.map((food, index) => (

            <motion.article
              key={food.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.07, 0.4),
              }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#191417] shadow-xl shadow-black/20 transition-all hover:border-red-500/40 hover:shadow-red-950/30"
            >

              {/* FOOD IMAGE */}

              <div className="relative h-56 overflow-hidden">

                <img
                  src={food.image}
                  alt={food.foodName}
                  loading="lazy"
                  onError={(e) => {
                    const fallback =
                      food.foodType === "Veg"
                        ? "/images/vegetarian-food-bg.jpg"
                        : "/images/non-vegetarian-food-bg.jpg";

                    if (!e.currentTarget.src.endsWith(fallback)) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* VEG / NON VEG BADGE */}

                <span
                  className={`absolute left-3 top-3 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold backdrop-blur-md ${
                    food.foodType === "Veg"
                      ? "border-green-400/30 bg-green-950/80 text-green-400"
                      : "border-red-400/30 bg-red-950/80 text-red-400"
                  }`}
                >

                  {food.foodType === "Veg" ? (
                    <Leaf size={13} />
                  ) : (
                    <Drumstick size={13} />
                  )}

                  {food.foodType}

                </span>

                {/* AVAILABLE BADGE */}

                <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1.5 text-xs text-green-400 backdrop-blur-md">

                  Available

                </span>

              </div>

              {/* FOOD DETAILS */}

              <div className="p-5">

                <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-red-400">

                  {food.category}

                </p>

                <h3 className="text-xl font-bold text-white">

                  {food.foodName}

                </h3>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-400">

                  {food.description}

                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">

                  <div>

                    <p className="text-xs text-gray-500">
                      Price
                    </p>

                    <p className="text-2xl font-black text-red-400">

                      ₹{food.price}

                    </p>

                  </div>

                  {/* ADD TO CART BUTTON */}

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(food)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                      addedFood === food.id
                        ? "bg-green-600 text-white"
                        : "bg-gradient-to-r from-red-500 to-red-700 text-white hover:brightness-110"
                    }`}
                  >

                    {addedFood === food.id ? (

                      <>
                        <CheckCircle size={17} />
                        Added
                      </>

                    ) : (

                      <>
                        <ShoppingCart size={17} />
                        Add to Cart
                      </>

                    )}

                  </motion.button>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

        {/* NO FOOD FOUND */}

        {displayedFoods.length === 0 && (

          <div className="py-20 text-center">

            <Search
              size={45}
              className="mx-auto mb-4 text-red-400"
            />

            <h3 className="text-2xl font-bold">
              No Food Found
            </h3>

            <p className="mt-3 text-gray-400">
              Try searching for another food item.
            </p>

          </div>

        )}

        {/* VIEW FULL FOOD MENU */}

        {limit && filteredFoods.length > limit && (

          <div className="mt-14 text-center">

            <Link
              to="/food-menu"
              className="inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-7 py-4 font-bold text-red-400 transition hover:bg-red-600 hover:text-white"
            >

              View Full Food Menu

              <ArrowRight size={20} />

            </Link>

          </div>

        )}

      </div>

    </section>
  );
}

export default AvailableFood;
