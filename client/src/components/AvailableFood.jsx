import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Search,
  ArrowRight,
  CheckCircle,
  Leaf,
  Drumstick,
  Utensils,
  ChevronDown,
  X,
  Plus,
} from "lucide-react";

import { useCart } from "../context/CartContext";

// FRONTEND FOOD DATA
import foods from "../data/foods";

function AvailableFood({ limit }) {
  const { addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState("All Meals");
  const [activeSubCategory, setActiveSubCategory] = useState("All Subcategories");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [addedFood, setAddedFood] =
    useState(null);
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedAddonQuantities, setSelectedAddonQuantities] = useState({});

  const categories = ["All Meals", ...new Set(foods.map((food) => food.category))];
  const subcategories = [
    "All Subcategories",
    ...new Set(
      foods
        .filter((food) => activeCategory === "All Meals" || food.category === activeCategory)
        .map((food) => food.subCategory)
    ),
  ];


  // FILTER AND SEARCH FOODS

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.foodName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All Meals" || food.category === activeCategory;
    const matchesSubCategory = activeSubCategory === "All Subcategories" || food.subCategory === activeSubCategory;
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  const displayedFoods = limit
    ? filteredFoods.slice(0, limit)
    : filteredFoods;

  // ADD TO CART

  const handleAddToCart = (food, addons = []) => {
    const addonTotal = addons.reduce((total, addon) => total + Number(addon.price) * Number(addon.quantity || 1), 0);
    const cartId = addons.length
      ? `${food.id}-${addons.map((addon) => `${addon.id}x${addon.quantity || 1}`).sort().join("-")}`
      : food.id;

    addToCart({
      id: cartId,
      baseFoodId: food.id,
      name: food.foodName,
      foodName: food.foodName,
      foodType: food.foodType,
      category: food.category,
      description: food.description,
      price: Number(food.price) + addonTotal,
      basePrice: Number(food.price),
      addons,
      image: food.image,
      availableQuantity: food.quantity,
      allergens: food.allergens ?? null,
      allergenVerified: food.allergenVerified === true,
    });

    setAddedFood(food.id);
    setSelectedFood(null);
    setSelectedAddonQuantities({});

    setTimeout(() => {
      setAddedFood(null);
    }, 1800);
  };

  const openAddonPicker = (food) => {
    setSelectedFood(food);
    setSelectedAddonQuantities({});
  };

  const toggleAddon = (addonId) => {
    setSelectedAddonQuantities((previous) => ({
      ...previous,
      [addonId]: previous[addonId] ? 0 : 1,
    }));
  };

  const changeAddonQuantity = (addonId, amount) => {
    setSelectedAddonQuantities((previous) => ({
      ...previous,
      [addonId]: Math.max(0, Number(previous[addonId] || 0) + amount),
    }));
  };

  const selectedAddons = selectedFood?.addons
    ?.filter((addon) => Number(selectedAddonQuantities[addon.id] || 0) > 0)
    .map((addon) => ({
      ...addon,
      quantity: Number(selectedAddonQuantities[addon.id]),
    })) || [];

  const selectedAddonsTotal = selectedAddons.reduce(
    (sum, addon) => sum + Number(addon.price) * Number(addon.quantity),
    0
  );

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

        {/* CATEGORY + SUBCATEGORY FILTERS */}

        <div className="mb-10 rounded-3xl border border-white/10 bg-[#191417]/80 p-4 shadow-xl shadow-black/10 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
            <span className="mr-2 text-xs font-bold uppercase tracking-[2px] text-gray-500">Category</span>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setActiveSubCategory("All Subcategories");
                }}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category ? "border-red-500 bg-red-600 text-white" : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-red-400 hover:text-white"}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">Subcategory</p>
              <p className="mt-1 text-sm text-gray-400">Refine the menu by meal style.</p>
            </div>
            <label className="relative min-w-64">
              <span className="sr-only">Choose subcategory</span>
              <select value={activeSubCategory} onChange={(event) => setActiveSubCategory(event.target.value)} className="w-full appearance-none rounded-xl border border-white/10 bg-[#100D10] px-4 py-3 pr-10 text-sm text-white outline-none focus:border-red-500">
                {subcategories.map((subcategory) => <option key={subcategory}>{subcategory}</option>)}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </label>
          </div>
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
                      onClick={() => openAddonPicker(food)}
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
                        <Plus size={17} />
                        Customize & Add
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

      {selectedFood && (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">

    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#191519] p-5 shadow-2xl sm:p-8"
    >

      {/* HEADER */}

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[2px] text-red-300">
            Customize your meal
          </p>

          <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            {selectedFood.foodName}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            Choose optional add-ons prepared by the hotel.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedFood(null)}
          aria-label="Close add-on picker"
          style={{
            width: "38px",
            height: "38px",
            padding: 0,
            borderRadius: "12px",
            background: "#ed2944",
          }}
          className="flex shrink-0 items-center justify-center text-white"
        >
          <X size={19} />
        </button>

      </div>

      {/* ADD-ON ITEMS */}

      <div className="mt-7 space-y-3">

        {selectedFood.addons?.map((addon) => {

          const quantity = Number(
            selectedAddonQuantities[addon.id] || 0
          );

          const selected = quantity > 0;

          return (

            <div
              key={addon.id}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border p-3.5 transition sm:p-4 ${
                selected
                  ? "border-red-500/50 bg-red-500/5"
                  : "border-white/10 bg-[#151215]"
              }`}
            >

              {/* CHECKBOX AND FOOD NAME */}

              <button
                type="button"
                onClick={() => toggleAddon(addon.id)}
                aria-pressed={selected}
                style={{
                  background: "transparent",
                  backgroundImage: "none",
                  boxShadow: "none",
                  border: "none",
                  padding: 0,
                  borderRadius: 0,
                }}
                className="flex min-w-0 items-center gap-3 text-left"
              >

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    selected
                      ? "border-red-400 bg-red-500"
                      : "border-white/30"
                  }`}
                >
                  {selected && <CheckCircle size={14} />}
                </span>

                <span className="min-w-0">

                  <strong className="block text-sm font-semibold leading-snug text-white">
                    {addon.name}
                  </strong>

                  <small className="mt-1 block text-[11px] leading-relaxed text-gray-400">
                    Optional hotel add-on
                  </small>

                </span>

              </button>

              {/* PRICE AND QUANTITY */}

              <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                <span className="w-10 text-right text-xs font-bold text-red-300 sm:w-12 sm:text-sm">
                  +₹{addon.price}
                </span>

                <button
                  type="button"
                  onClick={() => changeAddonQuantity(addon.id, -1)}
                  disabled={!selected}
                  aria-label={`Decrease ${addon.name}`}
                  style={{
                    width: "30px",
                    height: "32px",
                    padding: 0,
                    borderRadius: "10px",
                    background: "#842331",
                  }}
                  className="flex items-center justify-center text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>

                <span className="w-5 text-center text-sm font-semibold tabular-nums text-white">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => changeAddonQuantity(addon.id, 1)}
                  aria-label={`Increase ${addon.name}`}
                  style={{
                    width: "30px",
                    height: "32px",
                    padding: 0,
                    borderRadius: "10px",
                    background: "#ed2944",
                  }}
                  className="flex items-center justify-center text-white"
                >
                  +
                </button>

              </div>

            </div>

          );
        })}

      </div>

      {/* TOTAL AND ADD TO CART */}

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">

        <div>

          <p className="text-xs text-gray-400">
            Total for this item
          </p>

          <p className="mt-1 text-2xl font-bold text-red-300">
            ₹{(Number(selectedFood.price) + selectedAddonsTotal).toFixed(2)}
          </p>

        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => handleAddToCart(selectedFood, selectedAddons)}
          className="shrink-0 rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-950/30 sm:px-7"
        >
          Add to cart
        </motion.button>

      </div>

    </motion.div>

  </div>
)}

    </section>
  );
}

export default AvailableFood;
