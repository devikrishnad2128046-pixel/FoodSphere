import recycleIcon from "../assets/icons/recycle.svg";
import searchIcon from "../assets/icons/search.svg";
import cartIcon from "../assets/icons/cart.svg";
import heartIcon from "../assets/icons/heart.svg";
import bowlIcon from "../assets/icons/food-bowl.svg";
import vegIcon from "../assets/icons/vegetarian.svg";
import nonVegIcon from "../assets/icons/non-vegetarian.svg";
import packageIcon from "../assets/icons/package.svg";
import clockIcon from "../assets/icons/clock.svg";
import allergyIcon from "../assets/icons/allergy.svg";
import deleteIcon from "../assets/icons/delete.svg";
import checkIcon from "../assets/icons/check.svg";
import plusIcon from "../assets/icons/plus.svg";
import arrowIcon from "../assets/icons/arrow-right.svg";
import liveIcon from "../assets/icons/live.svg";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import rescueBg from "../assets/images/food-rescue-bg.png";

const BASE_URL = "http://localhost:5000/api/food";
const API_URL = `${BASE_URL}/rescue`;

const initialForm = {
  foodName: "",
  foodType: "Veg",
  category: "",
  description: "",
  price: "",
  originalPrice: "",
  rescuePrice: "",
  quantity: "",
  image: "",
  allergyInfo: "",
  pickupDeadline: "",
};

function FoodRescue() {
  const [rescueFoods, setRescueFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState(initialForm);
  const [searchTerm, setSearchTerm] = useState("");
  const [foodFilter, setFoodFilter] = useState("All");
  const [sortBy, setSortBy] = useState("latest");

  // FETCH RESCUE FOODS

  const fetchRescueFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load rescue foods."
        );
      }

      setRescueFoods(data.foods || []);
    } catch (err) {
      setError(err.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRescueFoods();
  }, []);

  // FORM INPUT CHANGE

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ADD RESCUE FOOD

  const handleAddFood = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const foodData = {
        ...formData,
        price: Number(formData.rescuePrice),
        originalPrice: Number(formData.originalPrice),
        rescuePrice: Number(formData.rescuePrice),
        quantity: Number(formData.quantity),
        isRescue: true,
        pickupDeadline: formData.pickupDeadline
          ? new Date(formData.pickupDeadline).toISOString()
          : null,
      };

      const response = await fetch(`${BASE_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(foodData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Food could not be added."
        );
      }

      setSuccess("Rescue food added successfully!");
      setFormData(initialForm);

      await fetchRescueFoods();

      document
        .getElementById("rescue-foods")
        ?.scrollIntoView({
          behavior: "smooth",
        });

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE RESCUE FOOD

  const handleDeleteFood = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this rescue food?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Food could not be deleted."
        );
      }

      setRescueFoods((previous) =>
        previous.filter((food) => food._id !== id)
      );

      setSuccess("Food deleted successfully!");

    } catch (err) {
      setError(err.message || "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  // SEARCH, FILTER AND SORT

  const filteredFoods = rescueFoods
    .filter((food) =>
      food.foodName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .filter((food) =>
      foodFilter === "All"
        ? true
        : food.foodType === foodFilter
    )
    .sort((a, b) => {
      const priceA =
        a.rescuePrice > 0 ? a.rescuePrice : a.price;

      const priceB =
        b.rescuePrice > 0 ? b.rescuePrice : b.price;

      if (sortBy === "low") return priceA - priceB;
      if (sortBy === "high") return priceB - priceA;

      return (
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    });

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#21171d] px-4 py-3 text-white outline-none transition focus:border-[#ff5555]";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100e11] text-white">

      

      {/* =========================
          PREMIUM HERO SECTION
      ========================= */}

      <section className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[#100e11] px-6 pb-20 pt-28 md:px-12">

        {/* BACKGROUND IMAGE */}

        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2.5,
            ease: "easeOut",
          }}
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${rescueBg})`,
          }}
        />

        {/* DARK OVERLAY */}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/50 to-black/10" />

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#100e11] via-transparent to-black/20" />

        {/* RED GLOW ANIMATION */}

        <motion.div
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-32 top-10 z-10 h-96 w-96 rounded-full bg-red-600/20 blur-[130px]"
        />

        {/* HERO CONTENT */}

        <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex rounded-full border border-[#ff5555]/40 bg-[#ff5555]/10 px-5 py-3 text-xs font-semibold tracking-[3px] text-[#ff7777] backdrop-blur-md"
            >
              <img src={recycleIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> FOOD RESCUE PROGRAM
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
              }}
              className="mt-7 text-5xl font-extrabold leading-tight md:text-7xl"
            >
              Save Good Food.

              <span className="mt-2 block bg-gradient-to-r from-[#ff5555] via-orange-400 to-[#ff7777] bg-clip-text text-transparent">
                Make a Difference.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.5,
              }}
              className="mt-6 max-w-xl text-base leading-8 text-gray-200 md:text-lg"
            >
              Discover surplus food from our partner
              restaurants at special discounted prices.
              Enjoy delicious food while helping reduce
              unnecessary food waste.
            </motion.p>

            {/* HERO BUTTONS */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.7,
              }}
              className="mt-9 flex flex-wrap gap-4"
            >

              <motion.a
                href="#add-rescue-food"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl bg-gradient-to-r from-[#ff5555] to-[#b7192a] px-7 py-4 font-bold text-white shadow-xl shadow-red-900/40"
              >
                <img src={plusIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Add Rescue Food
              </motion.a>

              <motion.a
                href="#rescue-foods"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border border-white/30 bg-white/5 px-7 py-4 font-semibold backdrop-blur-md transition hover:border-[#ff5555]"
              >
                Explore Rescue Food <img src={arrowIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" />
              </motion.a>

            </motion.div>

            {/* STATISTICS */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.9,
              }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/20 pt-7"
            >

              <div>
                <h3 className="text-3xl font-bold text-[#ff6666]">
                  50%
                </h3>

                <p className="mt-2 text-xs text-gray-300">
                  Special Discounts
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#ff6666]">
                  Fresh
                </h3>

                <p className="mt-2 text-xs text-gray-300">
                  Quality Food
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#ff6666]">
                  Eco
                </h3>

                <p className="mt-2 text-xs text-gray-300">
                  Less Food Waste
                </p>
              </div>

            </motion.div>

          </motion.div>


        </div>

      </section>

      {/* =========================
          ADD RESCUE FOOD FORM
      ========================= */}

      <section
        id="add-rescue-food"
        className="scroll-mt-24 bg-[#171116] px-6 py-20 md:px-12"
      >

        <div className="mx-auto max-w-5xl">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 text-center"
          >

            <p className="text-sm font-bold tracking-[4px] text-[#ff6666]">
              HOTEL FOOD MANAGEMENT
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Add Rescue Food
            </h2>

            <p className="mt-4 text-gray-400">
              Add your surplus food and make it available
              at a special price.
            </p>

          </motion.div>

          {success && (
            <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center text-green-400">
              <img src={checkIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> {success}
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-red-400">
              {error}
            </div>
          )}

          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleAddFood}
            className="rounded-3xl border border-white/10 bg-[#21171d] p-6 shadow-2xl md:p-10"
          >

            <div className="grid gap-6 md:grid-cols-2">

              {/* FOOD NAME */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Food Name *
                </label>

                <input
                  required
                  name="foodName"
                  value={formData.foodName}
                  onChange={handleChange}
                  placeholder="Example: Veg Meal Box"
                  className={inputClass}
                />
              </div>

              {/* FOOD TYPE */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Food Type *
                </label>

                <select
                  name="foodType"
                  value={formData.foodType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Veg">
                    Vegetarian
                  </option>

                  <option value="Non-Veg">
                    Non-Vegetarian
                  </option>
                </select>
              </div>

              {/* CATEGORY */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Category *
                </label>

                <input
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Example: Lunch"
                  className={inputClass}
                />
              </div>

              {/* QUANTITY */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Available Quantity *
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  className={inputClass}
                />
              </div>

              {/* ORIGINAL PRICE */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Original Price (₹) *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  placeholder="150"
                  className={inputClass}
                />
              </div>

              {/* RESCUE PRICE */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Rescue Price (₹) *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  name="rescuePrice"
                  value={formData.rescuePrice}
                  onChange={handleChange}
                  placeholder="80"
                  className={inputClass}
                />
              </div>

              {/* FOOD IMAGE */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Food Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/food.jpg"
                  className={inputClass}
                />
              </div>

              {/* PICKUP DEADLINE */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Pickup Deadline
                </label>

                <input
                  type="datetime-local"
                  name="pickupDeadline"
                  value={formData.pickupDeadline}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe your rescue food..."
                  className={inputClass}
                />
              </div>

              {/* ALLERGY INFORMATION */}

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Allergy Information
                </label>

                <input
                  name="allergyInfo"
                  value={formData.allergyInfo}
                  onChange={handleChange}
                  placeholder="Example: Contains dairy, nuts..."
                  className={inputClass}
                />
              </div>

            </div>

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] py-4 font-bold text-white shadow-lg transition hover:shadow-red-900/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting
                ? "Adding Food..."
                : <><img src={plusIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Add Rescue Food</>}
            </motion.button>

          </motion.form>

        </div>

      </section>

      {/* =========================
          HOW FOOD RESCUE WORKS
      ========================= */}

      <section className="border-y border-white/5 bg-[#100e11] px-6 py-20 md:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="text-sm font-bold tracking-[4px] text-[#ff6666]">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              How Food Rescue Works
            </h2>

            <p className="mt-4 text-gray-400">
              Three simple steps to save food and enjoy
              great deals.
            </p>

          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">

            {[
              {
                icon: searchIcon,
                title: "Discover Food",
                description:
                  "Explore surplus food from our partner hotels.",
              },
              {
                icon: cartIcon,
                title: "Place Your Order",
                description:
                  "Choose rescue meals at discounted prices.",
              },
              {
                icon: heartIcon,
                title: "Collect & Enjoy",
                description:
                  "Collect your food before the pickup deadline.",
              },
            ].map((step, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -10 }}
                className="rounded-2xl border border-white/10 bg-[#21171d] p-8 text-center transition-colors hover:border-[#ff5555]/50"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff5555]/10 text-3xl">
                  <img src={step.icon} alt="" className="inline-block h-9 w-9 shrink-0 align-middle" />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {step.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================
          AVAILABLE RESCUE FOODS
      ========================= */}

      <section
        id="rescue-foods"
        className="scroll-mt-24 px-6 py-20 md:px-12"
      >

        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-sm font-bold tracking-[4px] text-[#ff6666]">
                SAVE FOOD, SAVE MONEY
              </p>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Available Rescue Foods
              </h2>

              <p className="mt-4 text-gray-400">
                Special food deals waiting to be rescued.
              </p>

            </div>

            <span className="w-fit rounded-full border border-green-500/20 bg-green-500/10 px-5 py-3 text-sm font-semibold text-green-400">
              <img src={liveIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> {rescueFoods.length} Live Listings
            </span>

          </div>

          {/* SEARCH AND FILTER */}

          {!loading && !error && (

            <div className="mt-10 grid gap-4 md:grid-cols-3">

              <div className="relative">
                <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2" />
                <input
                type="text"
                placeholder="Search rescue food..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className={`${inputClass} pl-10`}
              />
              </div>

              <select
                value={foodFilter}
                onChange={(e) =>
                  setFoodFilter(e.target.value)
                }
                className={inputClass}
              >
                <option value="All">
                  All Foods
                </option>

                <option value="Veg">
                  Vegetarian
                </option>

                <option value="Non-Veg">
                  Non-Vegetarian
                </option>
              </select>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className={inputClass}
              >
                <option value="latest">
                  Latest Foods
                </option>

                <option value="low">
                  Price: Low to High
                </option>

                <option value="high">
                  Price: High to Low
                </option>
              </select>

            </div>

          )}

          {/* LOADING */}

          {loading && (

            <div className="py-20 text-center">

              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#ff5555]/20 border-t-[#ff5555]" />

              <p className="mt-5 text-gray-400">
                Loading available rescue foods...
              </p>

            </div>

          )}

          {/* ERROR MESSAGE */}

          {!loading && error && (

            <div className="mt-12 rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center">

              <p className="text-red-400">
                {error}
              </p>

              <button
                onClick={fetchRescueFoods}
                className="mt-5 rounded-xl bg-[#ff5555] px-6 py-3 font-bold"
              >
                Try Again
              </button>

            </div>

          )}

          {/* NO FOOD AVAILABLE */}

          {!loading &&
            !error &&
            rescueFoods.length === 0 && (

              <div className="mt-12 rounded-2xl border border-white/10 bg-[#1b171b] p-12 text-center">

                <div className="text-6xl">
                  <img src={bowlIcon} alt="" className="inline-block h-16 w-16 shrink-0 align-middle" />
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  No Rescue Foods Available
                </h3>

                <p className="mt-3 text-gray-400">
                  Add a rescue food using the form above.
                </p>

              </div>

            )}

          {/* NO SEARCH RESULTS */}

          {!loading &&
            !error &&
            rescueFoods.length > 0 &&
            filteredFoods.length === 0 && (

              <div className="mt-12 rounded-2xl border border-white/10 bg-[#1b171b] p-12 text-center">

                <h3 className="text-2xl font-bold">
                  No Matching Foods Found
                </h3>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setFoodFilter("All");
                    setSortBy("latest");
                  }}
                  className="mt-6 rounded-xl bg-[#ff5555] px-6 py-3 font-bold"
                >
                  Clear Filters
                </button>

              </div>

            )}

          {/* FOOD CARDS */}

          {!loading &&
            !error &&
            filteredFoods.length > 0 && (

              <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

                {filteredFoods.map((food) => {

                  const rescuePrice =
                    food.rescuePrice > 0
                      ? food.rescuePrice
                      : food.price;

                  const originalPrice =
                    food.originalPrice > 0
                      ? food.originalPrice
                      : food.price;

                  const discount =
                    originalPrice > rescuePrice
                      ? Math.round(
                          ((originalPrice - rescuePrice) /
                            originalPrice) *
                            100
                        )
                      : 0;

                  return (

                    <motion.div
                      key={food._id}
                      initial={{ opacity: 0, y: 35 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ y: -8 }}
                      className="group overflow-hidden rounded-3xl border border-white/10 bg-[#1b171b] transition-colors hover:border-[#ff5555]/50 hover:shadow-2xl hover:shadow-red-950/20"
                    >

                      {/* FOOD IMAGE */}

                      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#422027] to-[#21171d]">

                        {food.image ? (

                          <img
                            src={food.image}
                            alt={food.foodName}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                          />

                        ) : (

                          <span className="text-8xl">
                            {food.foodType === "Veg"
                              ? <img src={vegIcon} alt="" className="inline-block h-20 w-20 shrink-0 align-middle" />
                              : <img src={nonVegIcon} alt="" className="inline-block h-20 w-20 shrink-0 align-middle" />}
                          </span>

                        )}

                        <span className="absolute left-5 top-5 rounded-full bg-[#ff5555] px-4 py-2 text-xs font-bold">
                          FOOD RESCUE
                        </span>

                        {discount > 0 && (

                          <span className="absolute right-5 top-5 rounded-full bg-black/70 px-3 py-2 text-xs font-semibold text-green-300">
                            {discount}% OFF
                          </span>

                        )}

                      </div>

                      {/* FOOD DETAILS */}

                      <div className="p-6">

                        <p className="text-xs font-bold tracking-widest text-[#ff7777]">
                          {food.category} · {food.foodType}
                        </p>

                        <h3 className="mt-3 text-xl font-bold">
                          {food.foodName}
                        </h3>

                        <p className="mt-3 min-h-[60px] text-sm leading-6 text-gray-400">
                          {food.description ||
                            "Fresh rescue food available."}
                        </p>

                        {/* PRICE */}

                        <div className="mt-5">

                          <span className="text-2xl font-extrabold text-[#ff6666]">
                            ₹{rescuePrice}
                          </span>

                          {originalPrice > rescuePrice && (

                            <span className="ml-2 text-sm text-gray-500 line-through">
                              ₹{originalPrice}
                            </span>

                          )}

                        </div>

                        {/* ADDITIONAL INFORMATION */}

                        <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-gray-400">

                          <p>
                            <img src={packageIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> {food.quantity} boxes available
                          </p>

                          <p>
                            <img src={clockIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Pickup:{" "}
                            {food.pickupDeadline
                              ? new Date(
                                  food.pickupDeadline
                                ).toLocaleString()
                              : "No deadline specified"}
                          </p>

                          <p>
                            <img src={allergyIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Allergy:{" "}
                            {food.allergyInfo ||
                              "Not specified"}
                          </p>

                        </div>

                        {/* AVAILABILITY */}

                        {Number(food.quantity) > 0 &&
                        (!food.pickupDeadline ||
                          new Date(food.pickupDeadline) >
                            new Date()) ? (

                          <div className="mt-5 rounded-xl bg-green-500/10 py-3 text-center font-bold text-green-400">
                            <img src={checkIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Available for Rescue
                          </div>

                        ) : (

                          <div className="mt-5 rounded-xl bg-red-500/10 py-3 text-center font-bold text-red-400">
                            Currently Unavailable
                          </div>

                        )}

                        {/* DELETE BUTTON */}

                        <button
                          onClick={() =>
                            handleDeleteFood(food._id)
                          }
                          disabled={
                            deletingId === food._id
                          }
                          className="mt-4 w-full rounded-xl border border-red-500/30 bg-red-500/10 py-3 font-bold text-red-400 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                        >
                          {deletingId === food._id
                            ? "Deleting..."
                            : <>{null}<img src={deleteIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" /> Remove Food</>}
                        </button>

                      </div>

                    </motion.div>

                  );

                })}

              </div>

            )}

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            Food availability is fetched directly from the
            FoodSphere database.
          </p>

        </div>

      </section>

      {/* =========================
          BOTTOM BANNER
      ========================= */}

      <section className="px-6 pb-20 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#ff5555]/20 bg-gradient-to-r from-[#35191f] to-[#21171d] px-8 py-12 text-center md:px-16"
        >

          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-[100px]" />

          <div className="relative">

            <h2 className="text-3xl font-bold md:text-4xl">
              Together, We Can Reduce Food Waste.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
              Choose rescued meals, enjoy affordable food
              and help create a more sustainable future.
            </p>

            <motion.a
              href="#add-rescue-food"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 inline-block rounded-xl bg-[#ff5555] px-8 py-4 font-bold transition hover:bg-[#e94444]"
            >
              Add Rescue Food <img src={arrowIcon} alt="" className="inline-block h-5 w-5 shrink-0 align-middle" />
            </motion.a>

          </div>

        </motion.div>

      </section>

    </div>
  );
}

export default FoodRescue;