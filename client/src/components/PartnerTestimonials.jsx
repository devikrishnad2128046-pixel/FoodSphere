import React from "react";
import { ArrowUpRight, BadgeCheck, Building2, Quote, Star, Users } from "lucide-react";

const hotels = [
  { name: "Grand Courtyard Hotel", detail: "4,210 meals rescued · 52% less waste", tag: "VERIFIED" },
  { name: "Harborview Suites", detail: "3,840 meals rescued · Bakery & Bowls", tag: "VERIFIED" },
  { name: "The Parkside Inn", detail: "2,850 meals rescued · Multi-cuisine", tag: "TOP RATED" },
];

const reviews = [
  {
    text: "Allergy Alert flagged peanut oil in a satay dish before I even hit checkout. Saving 45% on hotel dinners without guessing ingredients is a game changer.",
    name: "Maya Lin",
    role: "Diner · San Francisco",
    rating: "5.0",
    initials: "ML",
  },
  {
    text: "Instead of discarding fresh dinner boxes at 9 PM, our kitchen publishes them on Platewell in two clicks and recovers nearly 70% of food cost.",
    name: "Chef Mateo Alvarez",
    role: "Grand Courtyard Hotel",
    rating: "VENDOR",
    initials: "MA",
  },
  {
    text: "The Harborview pastry boxes sell out in under 20 minutes every afternoon. Warm croissants at half price while helping cut waste feels effortless.",
    name: "Daniel Okafor",
    role: "Diner · 8 meals rescued",
    rating: "5.0",
    initials: "DO",
  },
];

export default function PartnerTestimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#100b0e] via-[#1b1015] to-[#2b1018] px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[2px] text-red-300">
              <Users size={13} />
              PARTNER HOTELS & TESTIMONIALS
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Trusted by <span className="text-red-400">48 hotel kitchens</span> and thousands of diners
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
              Real stories. Meaningful impact. Less food waste.
            </p>
          </div>

          <a href="#register" className="group inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-5 py-3 text-xs font-bold shadow-lg shadow-red-950/40 transition duration-300 hover:-translate-y-1 hover:shadow-red-700/30">
            Register your hotel kitchen
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {hotels.map((hotel) => (
            <div key={hotel.name} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-red-400/30 hover:bg-white/[0.07]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-300">
                  <Building2 size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white">{hotel.name}</h3>
                  <p className="mt-1 text-[10px] text-gray-400">{hotel.detail}</p>
                </div>
              </div>
              <BadgeCheck size={17} className="shrink-0 text-green-400" aria-label={hotel.tag} />
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="group flex min-h-[260px] flex-col justify-between rounded-[26px] border border-white/10 bg-black/20 p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-red-400/30 hover:bg-black/30">
              <div>
                <div className="flex items-center justify-between">
                  <Quote size={28} className="text-red-400/60" />
                  <div className="flex items-center gap-1 text-amber-300">
                    {review.rating === "VENDOR" ? <BadgeCheck size={15} /> : <Star size={14} fill="currentColor" />}
                    <span className="text-[10px] font-bold tracking-wider">{review.rating === "VENDOR" ? "VERIFIED VENDOR" : review.rating}</span>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-gray-300">“{review.text}”</p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-red-700 text-xs font-black text-white">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{review.name}</h4>
                  <p className="mt-1 text-[11px] text-gray-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
