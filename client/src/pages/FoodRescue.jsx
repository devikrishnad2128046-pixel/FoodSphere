import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import RescueCard from "../components/rescue/RescueCard";
import RescueHeader from "../components/rescue/RescueHeader";
import { useRescue } from "../context/RescueContext";
import { getRescueStatus } from "../utils/rescueUtils";

export default function FoodRescue() {
  const { listings, updateListing } = useRescue();
  const reduceMotion = useReducedMotion();

  const resetDemoStock = () => {
    if (!window.confirm("Reset all listings as simulated demo food? Not for real food sales.")) return;

    const now = Date.now();

    listings.forEach((item) => {
      updateListing(item.id, {
        isDemo: true,
        isAvailable: true,
        quantity: Math.max(5, Number(item.quantity) || 0),
        saleStart: new Date(now - 60000).toISOString(),
        saleEnd: new Date(now + 86400000).toISOString(),
        safeConsumptionDeadline: new Date(now + 86400000).toISOString()
      });
    });
  };
  const [query, setQuery] = useState("");
  const [foodType, setFoodType] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("ending");
  const [, refresh] = useState(0);
  useEffect(() => { const timer = setInterval(() => refresh((value) => value + 1), 1000); return () => clearInterval(timer); }, []);

  const visibleListings = useMemo(() => listings.filter((item) => {
    const matchesQuery = `${item.foodName} ${item.hotelName}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (foodType === "All" || item.foodType === foodType) && (status === "All" || getRescueStatus(item) === status);
  }).sort((a, b) => sort === "price" ? a.rescuePrice - b.rescuePrice : sort === "discount" ? ((b.originalPrice - b.rescuePrice) / b.originalPrice) - ((a.originalPrice - a.rescuePrice) / a.originalPrice) : new Date(a.saleEnd) - new Date(b.saleEnd)), [listings, query, foodType, status, sort]);

  return <main className="min-h-screen bg-[#100D10] text-white"><RescueHeader />
    <div className="mx-auto max-w-7xl px-6 pt-6">
      <button
        type="button"
        onClick={resetDemoStock}
        className="rounded-xl bg-red-600 px-5 py-3 font-bold text-white"
      >
        Reset Demo Stock
      </button>
      <p className="mt-2 text-xs text-gray-400">
        Simulation only - not for real food sales.
      </p>
    </div><section id="rescue-marketplace" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14 md:px-12"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="flex items-center gap-2 text-sm font-bold tracking-[3px] text-red-300"><Sparkles size={16} />LIVE MARKETPLACE</p><h2 className="mt-3 text-3xl font-black md:text-4xl">Today's rescue deals</h2></div><div className="text-sm text-gray-400">{visibleListings.length} listings available</div></div><div className="mb-8 grid gap-3 rounded-2xl border border-white/10 bg-[#191417] p-4 md:grid-cols-[2fr_1fr_1fr_1fr]"><label className="flex items-center gap-3 rounded-xl bg-black/20 px-4"><Search size={18} className="text-gray-500" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search food or hotel" className="w-full bg-transparent py-3 text-sm outline-none" /></label><select value={foodType} onChange={(e) => setFoodType(e.target.value)} className="rounded-xl bg-black/20 px-4 py-3 text-sm outline-none"><option value="All">All food types</option><option value="Veg">Vegetarian</option><option value="Non-Veg">Non-vegetarian</option></select><select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl bg-black/20 px-4 py-3 text-sm outline-none"><option value="All">All statuses</option><option value="Live Sale">Live sale</option><option value="Upcoming">Upcoming</option><option value="Ending Soon">Ending soon</option><option value="Sold Out">Sold out</option></select><select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl bg-black/20 px-4 py-3 text-sm outline-none"><option value="ending">Ending soon</option><option value="price">Lowest price</option><option value="discount">Highest discount</option></select></div>{visibleListings.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{visibleListings.map((listing) => 
<motion.div
  key={listing.id}
  initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.6 }}
  whileHover={{ y: reduceMotion ? 0 : -6 }}
>
  <RescueCard listing={listing} />
</motion.div>
)}</div> : <div className="rounded-3xl border border-white/10 bg-[#191417] p-14 text-center"><SlidersHorizontal size={42} className="mx-auto text-red-300" /><h3 className="mt-4 text-2xl font-bold">No rescue listings match those filters</h3><p className="mt-2 text-gray-400">Try another food, hotel, or sale status.</p></div>}</section></main>;
}
