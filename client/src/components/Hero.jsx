import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  { eyebrow: "FOOD RESCUE · LIVE TODAY", title: "Good Food Deserves a Second Chance.", description: "Discover freshly prepared surplus meals from trusted hotels and restaurants at affordable prices before the day ends.", primary: "Explore Rescue Food", secondary: "How It Works", image: "/images/home-bg.png" },
  { eyebrow: "END-OF-DAY FOOD DEALS", title: "The Day Ends. The Good Food Doesn't.", description: "Unlock exclusive end-of-day food deals from your favourite restaurants and save money while reducing food waste.", primary: "View Today's Deals", secondary: "Explore Hotels", image: "/images/food-rescue-bg.png" },
  { eyebrow: "QUALITY MEALS · RESCUE PRICES", title: "Eat Well. Spend Less. Waste Less.", description: "Enjoy quality meals at discounted prices during limited-time food rescue sales.", primary: "Shop Rescue Meals", secondary: "View Sale Timings", image: "/images/menu-bg.png" },
  { eyebrow: "PARTNER WITH FOODSPHERE", title: "Turn Surplus Food Into New Opportunities.", description: "Help hotels and restaurants reduce food waste, recover revenue, and contribute to a sustainable future.", primary: "Become a Partner", secondary: "Learn More", image: "/images/home-bg.png" },
];

export default function Hero() {
  const [active, setActive] = useState(0); const [paused, setPaused] = useState(false); const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => { const query = window.matchMedia("(prefers-reduced-motion: reduce)"); const update = () => setReducedMotion(query.matches); update(); query.addEventListener?.("change", update); return () => query.removeEventListener?.("change", update); }, []);
  useEffect(() => { if (paused || reducedMotion) return undefined; const timer = setInterval(() => setActive((value) => (value + 1) % slides.length), 6000); return () => clearInterval(timer); }, [paused, reducedMotion]);
  const slide = slides[active];
  return <section className="relative isolate min-h-[760px] overflow-hidden bg-[#100d10] px-5 pb-24 pt-32 text-white sm:px-8 lg:pt-36" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}><AnimatePresence mode="wait"><motion.div key={slide.image} initial={{ opacity: 0 }} animate={{
  opacity: 1,
  scale: reducedMotion ? 1 : [1, 1.08, 1.02]
}}
exit={{ opacity: 0 }} transition={{
      opacity: { duration: reducedMotion ? 0 : 0.8 },
      scale: { duration: reducedMotion ? 0 : 12, ease: "easeInOut" }
    }} className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url(/images/home-premium-bg.png)" }} /></AnimatePresence><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100d10]/95 via-[#100d10]/45 to-transparent" /><div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100d10] via-transparent to-black/20" />
<motion.div
  aria-hidden="true"
  animate={{
    opacity: reducedMotion ? 0.15 : [0.15, 0.35, 0.15],
    scale: reducedMotion ? 1 : [1, 1.2, 1]
  }}
  transition={{
    duration: 7,
    repeat: reducedMotion ? 0 : Infinity,
    ease: "easeInOut"
  }}
  className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-red-600/20 blur-[130px]"
/>

<motion.div
  aria-hidden="true"
  animate={{
    y: reducedMotion ? 0 : [0, -40, 0]
  }}
  transition={{
    duration: 6,
    repeat: reducedMotion ? 0 : Infinity,
    ease: "easeInOut"
  }}
  className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-red-900/20 blur-[120px]"
/>

<div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl items-center"><AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -20 }} transition={{ duration: reducedMotion ? 0 : 0.55 }} className="max-w-3xl"><div className="mb-7 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-xs font-bold tracking-[2px] text-red-200"><span className="h-2.5 w-2.5 rounded-full bg-green-400" />{slide.eyebrow}</div><h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">{slide.title}</h1><p className="mt-8 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">{slide.description}</p><div className="mt-9 flex flex-wrap gap-4"><Link to={active === 3 ? "/hotel-register" : "/food-rescue"} className="rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-7 py-4 text-sm font-bold shadow-xl shadow-red-950/40 transition hover:-translate-y-1">{slide.primary} <span className="ml-2">→</span></Link><Link to={active === 1 ? "/partner-hotels" : "/about"} className="rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-bold backdrop-blur-lg transition hover:border-red-400 hover:bg-red-500/10">{slide.secondary}</Link></div></motion.div></AnimatePresence></div></section>;
}
