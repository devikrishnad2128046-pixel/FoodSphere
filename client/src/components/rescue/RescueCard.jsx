import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ShoppingBag, Timer } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { discountPercent, formatCountdown, getRescueStatus } from "../../utils/rescueUtils";

export default function RescueCard({ listing }) {
  const { addToCart } = useCart();
  const [now, setNow] = useState(() => Date.now());
  const status = getRescueStatus(listing, now);
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const countdownTarget = status === "Upcoming" ? listing.saleStart : listing.saleEnd;

  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#191417] shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-red-500/40">
      <div className="relative h-56 overflow-hidden">
        <img src={listing.image} alt={listing.foodName} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${status === "Upcoming" ? "bg-amber-400/90 text-black" : status === "Sold Out" || status === "Sale Ended" ? "bg-white/15 text-gray-200" : "bg-red-500 text-white"}`}>{status}</span>
        <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">{discountPercent(listing)}% OFF</span>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm text-gray-200"><MapPin size={15} className="text-red-300" />{listing.hotelName}</div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3"><div><h3 className="text-xl font-bold">{listing.foodName}</h3><p className="mt-1 text-xs text-gray-400">{listing.category} · {listing.foodType}</p></div><div className="text-right"><p className="text-xl font-black text-red-400">₹{listing.rescuePrice}</p><p className="text-xs text-gray-500 line-through">₹{listing.originalPrice}</p></div></div>
        <p className="line-clamp-2 text-sm leading-6 text-gray-400">{listing.description}</p>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-400"><span className="flex items-center gap-2"><Timer size={14} className="text-red-300" />{status === "Upcoming" ? "Starts" : "Ends"} {formatCountdown(countdownTarget, now)}</span><span className="flex items-center gap-2"><ShoppingBag size={14} className="text-red-300" />{listing.quantity} left</span></div>
        <div className="flex gap-2"><Link to={`/food-rescue/${listing.id}`} className="flex-1 rounded-xl border border-white/10 px-3 py-3 text-center text-sm font-semibold transition hover:bg-white/5">View details</Link><button type="button" disabled={!['Live Sale', 'Ending Soon'].includes(status)} onClick={() => addToCart({ ...listing, id: listing.id, name: listing.foodName, price: listing.rescuePrice, isRescue: true })} className="flex-1 rounded-xl bg-gradient-to-r from-red-700 to-red-500 px-3 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40">Add to cart</button></div>
      </div>
    </article>
  );
}
