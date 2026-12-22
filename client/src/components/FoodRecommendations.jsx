import React from "react";
import RecommendationCard from "./RecommendationCard";

const foods = [
  {
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=90",
    tag: "SEAFOOD",
    match: "95% MATCH",
    category: "GLUTEN-FREE",
    name: "Lemon Herb Salmon",
    description:
      "Delicious grilled salmon with lemon, fresh herbs and seasonal vegetables.",
    price: "$18.50",
  },
  {
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=90",
    tag: "ARTISAN GRAIN",
    match: "92% MATCH",
    category: "VEGETARIAN",
    name: "Wild Mushroom Risotto",
    description:
      "Rich and creamy mushroom risotto with fresh herbs and parmesan.",
    price: "$16.00",
  },
  {
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=90",
    tag: "WOOD-FIRED",
    match: "91% MATCH",
    category: "DAIRY-FREE",
    name: "Avocado Tomato Flatbread",
    description:
      "Crispy flatbread topped with avocado, fresh tomatoes and herbs.",
    price: "$13.50",
  },
];

function FoodRecommendations() {
  return (
    <section className="bg-[#100b10] px-4 sm:px-6 py-8 text-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-[8px] tracking-widest text-gray-400">
          SMART FOOD RECOMMENDATIONS
        </p>

        <div className="flex justify-between items-center mb-5 gap-3">
          <h2 className="text-base sm:text-lg font-bold">
            Picked for your taste and allergy profile
          </h2>

          <span className="text-[8px] border border-gray-700 px-2 py-1 shrink-0">
            CART : 0
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

          {foods.map((food) => (
            <RecommendationCard key={food.name} {...food} />
          ))}

        </div>
      </div>
    </section>
  );
}

export default FoodRecommendations;