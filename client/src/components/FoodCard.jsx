import React from "react";

function FoodCard({ image, tag, name, description, price, oldPrice }) {
  return (
    <div className="h-full flex flex-col overflow-hidden rounded-xl bg-[#191519] border border-[#594044] text-white hover:border-red-500/60 transition">

      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-52 sm:h-56 object-cover"
        />

        <span className="absolute top-3 left-3 bg-black/75 px-3 py-1 text-xs">
          {tag}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">

        <span className="text-xs text-red-400">
          SAVE 40% · AVAILABLE
        </span>

        <h3 className="font-bold mt-2 text-lg">{name}</h3>

        <p className="text-gray-400 text-xs mt-2 leading-5 flex-1">
          {description}
        </p>

        <div className="flex justify-between items-center gap-2 mt-5">

          <div>
            <span className="font-bold text-lg">{price}</span>
            <del className="text-gray-500 text-xs ml-2">
              {oldPrice}
            </del>
          </div>

          <span className="text-xs text-gray-400">
            PICKUP TODAY
          </span>

        </div>

        <div className="border border-gray-700 mt-4 p-3 flex justify-between text-xs rounded-md">
          <span>◷ PICKUP</span>
          <span>TODAY</span>
        </div>

      </div>
    </div>
  );
}

export default FoodCard;