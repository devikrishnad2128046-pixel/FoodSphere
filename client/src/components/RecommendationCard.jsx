import React from "react";
import { useCart } from "../context/CartContext";
import { Plus, Sparkles } from "lucide-react";

function RecommendationCard({
  id,
  image,
  tag,
  match,
  category,
  name,
  description,
  price,
}) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id,
      image,
      tag,
      match,
      category,
      name,
      description,
      price,
    });

    alert(`${name} added to cart successfully!`);
  };

  return (
    <article className="group overflow-hidden rounded-[26px] border border-white/10 bg-[#171218]/90 shadow-2xl shadow-black/20 transition duration-500 hover:-translate-y-2 hover:border-red-400/30 hover:shadow-red-950/20">

      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-[220px] w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#171218] via-black/10 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] font-bold tracking-[1.5px] text-white backdrop-blur-md">
          {tag}
        </span>

        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-green-400/20 bg-green-500/15 px-3 py-1.5 text-[9px] font-bold text-green-300 backdrop-blur-md">
          <Sparkles size={11} /> {match}
        </span>
      </div>

      <div className="p-5">

        <div className="flex items-center justify-between gap-3 text-[9px] font-bold tracking-[1.5px]">
          <span className="text-red-400">PERSONALIZED PICK</span>
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-gray-400">{category}</span>
        </div>

        <h3 className="mt-4 text-xl font-black text-white">
          {name}
        </h3>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-400">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-xl font-black text-white">{price}</span>

          <button
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-950/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-red-700/30"
          >
            <Plus size={15} />
            Add to Cart
          </button>
        </div>

      </div>
    </article>
  );
}

export default RecommendationCard;
