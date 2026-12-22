import React from "react";
import FoodCard from "./FoodCard";

function AvailableFood() {

  const foods = [
    {
      image: "/images/herb-chicken.jpg",
      tag: "SAVOURY MEAL",
      name: "Herb Chicken Bowl",
      description: "Freshly prepared chicken, seasonal vegetables and wholesome ingredients.",
      price: "$6.50",
      oldPrice: "$12.00",
    },
    {
      image: "/images/pastry-box.jpg",
      tag: "BAKERY BOX",
      name: "Pastry & Breakfast Box",
      description: "A selection of freshly baked pastries, breads and breakfast treats.",
      price: "$7.20",
      oldPrice: "$14.00",
    },
    {
      image: "/images/grain-bowl.jpg",
      tag: "CHEF SPECIAL",
      name: "Garden Paneer Bowl",
      description: "A nourishing bowl with fresh vegetables, paneer and fragrant grains.",
      price: "$8.40",
      oldPrice: "$16.00",
    },
  ];

  return (
    <section
      id="food"
      className="bg-[#100e11] text-white px-5 sm:px-8 lg:px-10 py-14"
    >

      <div className="max-w-7xl mx-auto">

        <p className="text-xs text-gray-400 tracking-wider">
          ● LESS FOOD WASTE · MORE GOOD
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mt-3">
          Currently available surplus from partner hotels
        </h2>

        <div className="flex flex-wrap gap-3 mt-6">

          <button className="bg-red-700 px-4 py-2 rounded-full text-xs">
            All Meals
          </button>

          <button className="border border-gray-600 px-4 py-2 rounded-full text-xs">
            Dinner Bundles
          </button>

          <button className="border border-gray-600 px-4 py-2 rounded-full text-xs">
            Bakery & Pastry
          </button>

          <button className="border border-gray-600 px-4 py-2 rounded-full text-xs">
            Chef Specials
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-7">

          {foods.map((food) => (
            <FoodCard key={food.name} {...food} />
          ))}

        </div>

      </div>
    </section>
  );
}

export default AvailableFood;