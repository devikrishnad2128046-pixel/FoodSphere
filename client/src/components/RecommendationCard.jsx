import React from "react";

function RecommendationCard({
  image,
  tag,
  match,
  category,
  name,
  description,
  price,
}) {
  return (
    <article className="overflow-hidden border border-[#49343d] bg-[#171218]">

      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-[145px] object-cover"
        />

        <span className="absolute top-2 left-2 bg-[#211820] px-2 py-1 text-[8px] text-white">
          {tag}
        </span>
      </div>

      <div className="p-3">

        <div className="flex justify-between text-[8px]">
          <span className="text-red-400">{match}</span>
          <span className="text-gray-400">{category}</span>
        </div>

        <h3 className="mt-2 text-sm font-bold text-white">
          {name}
        </h3>

        <p className="mt-1 text-[9px] leading-4 text-gray-400">
          {description}
        </p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-xs font-bold text-white">{price}</span>

          <button className="bg-[#b51f2c] px-3 py-2 text-[9px] font-semibold text-white">
            🛒 Add to Cart
          </button>
        </div>

      </div>
    </article>
  );
}

export default RecommendationCard;