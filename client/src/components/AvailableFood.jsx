
import React from "react";

const foods = [
  {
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

function AvailableFood() {
  return (
    <section
      id="food"
      className="w-full bg-[#100D10] text-white py-16 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-9">
          <p className="text-[11px] tracking-[2.5px] font-bold text-red-400 mb-3">
            LESS FOOD WASTE · MORE GOOD
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Currently available surplus from partner hotels
              </h2>

              <p className="text-gray-400 text-sm mt-3">
                Discover fresh meals at special prices while helping reduce food waste.
              </p>
            </div>

            <span className="text-xs text-gray-400 border border-white/10 rounded-full px-4 py-2 w-fit">
              48 Partner Hotels
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {["All Meals", "Dinner Bundles", "Bakery & Pastry", "Chef Specials"].map(
            (item, index) => (
              <button
                key={item}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  index === 0
                    ? "bg-[#b52125] text-white shadow-lg shadow-red-950/30"
                    : "border border-white/15 text-gray-300 hover:bg-[#b52125] hover:border-[#b52125]"
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map((food) => (
            <div
              key={food.name}
              className="group bg-[#191417] border border-white/10 rounded-2xl overflow-hidden hover:border-red-500/50 hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-black/20"
            >
              <div className="relative overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute top-4 left-4">
                  <span className="bg-black/75 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold tracking-wider px-3 py-2 rounded-full">
                    {food.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4">
                  <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-2 rounded-md">
                    {food.discount} · AVAILABLE
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold group-hover:text-red-400 transition-colors">
                  {food.name}
                </h3>

                <p className="text-xs text-gray-400 leading-6 mt-2 min-h-[48px]">
                  {food.description}
                </p>

                <div className="flex items-center gap-3 mt-5">
                  <span className="text-xl font-extrabold text-white">
                    {food.price}
                  </span>

                  <span className="text-xs text-gray-500 line-through">
                    {food.oldPrice}
                  </span>

                  <span className="ml-auto text-[10px] text-green-400 font-semibold">
                    PICKUP TODAY
                  </span>
                </div>

                <div className="border-t border-white/10 mt-5 pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">
                    ◷ PICKUP
                  </span>

                  <button className="bg-[#b52125] hover:bg-red-600 px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 hover:shadow-lg hover:shadow-red-900/30">
                    View Meal →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AvailableFood;
