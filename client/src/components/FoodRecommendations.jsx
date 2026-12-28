import React from "react";
import RecommendationCard from "./RecommendationCard";
import { useCart } from "../context/CartContext";
import { ArrowUpRight, Sparkles } from "lucide-react";

const foods = [
  {
    id: "rec1",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=90",
    tag: "SEAFOOD",
    match: "95% MATCH",
    category: "GLUTEN-FREE",
    name: "Lemon Herb Salmon",
    description: "Delicious grilled salmon with lemon, fresh herbs and seasonal vegetables.",
    price: "$18.50",
  },
  {
    id: "rec2",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=90",
    tag: "ARTISAN GRAIN",
    match: "92% MATCH",
    category: "VEGETARIAN",
    name: "Wild Mushroom Risotto",
    description: "Rich and creamy mushroom risotto with fresh herbs and parmesan.",
    price: "$16.00",
  },
  {
    id: "rec3",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=90",
    tag: "WOOD-FIRED",
    match: "91% MATCH",
    category: "DAIRY-FREE",
    name: "Avocado Tomato Flatbread",
    description: "Crispy flatbread topped with avocado, fresh tomatoes and herbs.",
    price: "$13.50",
  },
];

function FoodRecommendations() {
  const { totalItems } = useCart();

  return (
    <section className="relative overflow-hidden bg-[#100b10] px-4 py-20 text-white sm:px-6 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-red-700/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-700/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[2px] text-red-300">
              <Sparkles size={13} />
              SMART RECOMMENDATIONS
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Picked for your <span className="text-red-400">taste</span> and allergy profile
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-gray-400">
              Thoughtfully selected meals that match your preferences, dietary needs, and cravings.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/15 text-sm text-red-300">
              🛒
            </span>
            <div>
              <p className="text-[9px] font-bold tracking-[2px] text-gray-500">YOUR CART</p>
              <p className="mt-0.5 text-sm font-bold text-white">{totalItems} items ready</p>
            </div>
            <ArrowUpRight size={16} className="ml-2 text-gray-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((food) => (
            <RecommendationCard key={food.id} {...food} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FoodRecommendations;
