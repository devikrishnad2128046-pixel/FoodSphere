import React from "react";

function FoodCard({ image, tag, name, description, price, oldPrice }) {
  return (
    <div className="bg-[#171116] border border-[#49313b] rounded-sm overflow-hidden">

      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-36 sm:h-40 object-cover"
        />

        <span className="absolute top-2 left-2 bg-[#24151c] text-white text-[9px] px-2 py-1">
          {tag}
        </span>
      </div>

      <div className="p-3">

        <div className="flex justify-between items-center">
          <span className="text-[9px] text-red-400">
            ★★★★★
          </span>

          <span className="text-[9px] text-gray-400">
            CHEF SPECIAL
          </span>
        </div>

        <h3 className="text-white text-sm font-bold mt-2">
          {name}
        </h3>

        <p className="text-gray-400 text-[10px] leading-4 mt-2">
          {description}
        </p>

        <div className="flex justify-between items-center mt-4">

          <div>
            <span className="text-white font-bold text-sm">
              {price}
            </span>

            <del className="text-gray-500 text-[9px] ml-2">
              {oldPrice}
            </del>
          </div>

          <button className="bg-[#a91e2b] hover:bg-red-700 text-white text-[10px] px-3 py-2 rounded-sm">
            🛒 Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default FoodCard;