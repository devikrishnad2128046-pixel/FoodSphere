import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";

const workflowCards = [
  {
    icon: Users,
    number: "01",
    title: "Diners",
    role: "PRIMARY ROLE",
    description: "Search, order and track meals easily. Browse restaurants, inspect meal details, pricing and ingredients, add to cart, pay online and track order status.",
    link: "Explore diner features",
    accent: "from-red-500/25 to-orange-500/5",
    iconStyle: "bg-red-500/15 text-red-300 border-red-400/20",
    checks: ["Smart meal discovery", "Allergy alerts", "Live order tracking"],
  },
  {
    icon: Store,
    number: "02",
    title: "Hotel Managers",
    role: "VENDOR MODULE",
    description: "Manage menus and Food Rescue from one place. Update hotel profiles, publish dishes, pricing and availability, track orders and fulfil rescue items.",
    link: "Partner your hotel",
    accent: "from-orange-500/20 to-red-500/5",
    iconStyle: "bg-orange-500/15 text-orange-300 border-orange-400/20",
    checks: ["Menu management", "Availability controls", "Rescue fulfilment"],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Administrators",
    role: "ADMIN MODULE",
    description: "Monitor diners and partners across the platform. Verify vendor accounts, review food listings and audit payment records with confidence.",
    link: "View system modules",
    accent: "from-violet-500/20 to-red-500/5",
    iconStyle: "bg-violet-500/15 text-violet-300 border-violet-400/20",
    checks: ["Platform oversight", "Vendor verification", "Payment auditing"],
  },
];

function WorkflowCard({ item, direction }) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{ opacity: 0, x: direction * 35 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction * -35 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#171116]/95 bg-cover bg-center p-6 shadow-2xl shadow-black/30 sm:p-9"
      style={{ backgroundImage: "url('/images/workflow-bg.jpg')" }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} via-[#100d11]/90 to-[#100d11]/95`} />
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -right-8 top-8 h-40 w-40 rounded-full border border-white/5" />

      <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <div className="flex items-center justify-between">
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${item.iconStyle}`}>
              <Icon size={26} />
            </span>
            <span className="text-6xl font-black tracking-tighter text-white/[0.06] sm:text-7xl">{item.number}</span>
          </div>

          <p className="mt-8 text-[10px] font-bold tracking-[2.5px] text-red-300">{item.role}</p>
          <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{item.title}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">{item.description}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5 backdrop-blur-sm sm:p-6">
          <p className="text-[10px] font-bold tracking-[2px] text-gray-500">WHAT YOU CAN DO</p>
          <div className="mt-5 space-y-4">
            {item.checks.map((check) => (
              <div key={check} className="flex items-center gap-3 text-sm font-semibold text-gray-200">
                <CheckCircle2 size={17} className="shrink-0 text-green-400" />
                {check}
              </div>
            ))}
          </div>
          <button className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:gap-3 hover:text-red-300">
            {item.link}
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((current) => (current + 1) % workflowCards.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const selectSlide = (index) => {
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const moveSlide = (step) => {
    setDirection(step > 0 ? 1 : -1);
    setActiveIndex((current) => (current + step + workflowCards.length) % workflowCards.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#0d0b0e] px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-700/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-700/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[2px] text-red-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
              BUILT FOR THE REAL WORLD
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              One connected workflow for <span className="text-red-400">everyone.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              FoodSphere connects diners, hotel kitchens, and administrators in one simple, transparent ecosystem.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => moveSlide(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-white" aria-label="Previous workflow step">
              <ArrowLeft size={17} />
            </button>
            <button type="button" onClick={() => moveSlide(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-white" aria-label="Next workflow step">
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="mt-10" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div className="relative min-h-[430px] sm:min-h-[390px]">
            <AnimatePresence initial={false} mode="wait">
              <WorkflowCard key={workflowCards[activeIndex].title} item={workflowCards[activeIndex]} direction={direction} />
            </AnimatePresence>
          </div>

          {/* <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            {workflowCards.map((item, index) => (
              <button type="button" key={item.title} onClick={() => selectSlide(index)} className={`rounded-2xl border p-3 text-left transition sm:p-4 ${index === activeIndex ? "border-red-400/40 bg-red-500/10" : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"}`}>
                <span className="text-[9px] font-bold tracking-[1.5px] text-gray-500">STEP 0{index + 1}</span>
                <span className={`mt-1 block truncate text-xs font-bold sm:text-sm ${index === activeIndex ? "text-white" : "text-gray-400"}`}>{item.title}</span>
              </button>
            ))}
          </div> */}

          <div className="mt-5 flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div key={`${activeIndex}-${isPaused}`} initial={{ width: "0%" }} animate={{ width: isPaused ? "0%" : "100%" }} transition={{ duration: isPaused ? 0 : 5, ease: "linear" }} className="h-full rounded-full bg-red-400" />
            </div>
            <span className="text-[10px] font-bold tracking-widest text-gray-500">{activeIndex + 1} / {workflowCards.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
