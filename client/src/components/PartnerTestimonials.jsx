
import React from "react";

export default function PartnerTestimonials() {
  const hotels = [
    {
      name: "Grand Courtyard Hotel",
      detail: "4,210 meals rescued · 52% less waste",
      tag: "VERIFIED",
      icon: "🏨",
    },
    {
      name: "Harborview Suites",
      detail: "3,840 meals rescued · Bakery & Bowls",
      tag: "VERIFIED",
      icon: "🏢",
    },
    {
      name: "The Parkside Inn",
      detail: "2,850 meals rescued · Multi-cuisine",
      tag: "TOP RATED",
      icon: "🏩",
    },
  ];

  const reviews = [
    {
      text: "Allergy Alert flagged peanut oil in a satay dish before I even hit checkout. Saving 45% on hotel dinners without guessing ingredients is a game changer.",
      name: "Maya Lin",
      role: "Diner · San Francisco",
      rating: "5.0",
    },
    {
      text: "Instead of discarding fresh dinner boxes at 9 PM, our kitchen publishes them on Platewell in two clicks and recovers nearly 70% of food cost.",
      name: "Chef Mateo Alvarez",
      role: "Grand Courtyard Hotel",
      rating: "VENDOR",
    },
    {
      text: "The Harborview pastry boxes sell out in under 20 minutes every afternoon. Warm croissants at half price while helping cut waste feels effortless.",
      name: "Daniel Okafor",
      role: "Diner · 8 meals rescued",
      rating: "5.0",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-r from-[#100B0E] via-[#1B1015] to-[#3B1018] text-white px-6 md:px-12 pt-10 pb-12">

      <div className="max-w-[1400px] mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 mb-9">

          <div>
            <p className="text-[11px] tracking-[3px] font-bold text-red-400 mb-3">
              PARTNER HOTELS & TESTIMONIALS
            </p>

            <h2 className="text-3xl md:text-[38px] leading-tight font-extrabold tracking-tight max-w-[750px]">
              Trusted by 48 hotel kitchens and thousands of diners
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Real stories. Meaningful impact. Less food waste.
            </p>
          </div>

          <a
            href="#register"
            className="px-6 py-3 rounded-full border border-red-500/50 text-sm font-semibold hover:bg-red-600 hover:border-red-600 transition-all duration-300"
          >
            Register your hotel kitchen <span className="ml-2">→</span>
          </a>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">

          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="group border border-white/10 bg-white/[0.035] rounded-2xl p-5 flex items-center justify-between hover:border-red-500/50 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
            >

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/20 flex items-center justify-center text-xl">
                  {hotel.icon}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    {hotel.name}
                  </h3>

                  <p className="text-[11px] text-gray-400 mt-2">
                    {hotel.detail}
                  </p>
                </div>

              </div>

              <span className="text-[9px] font-bold tracking-wider text-red-400">
                {hotel.tag}
              </span>

            </div>
          ))}

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="group border border-white/10 bg-white/[0.035] rounded-2xl p-6 flex flex-col justify-between min-h-[190px] hover:border-red-500/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
            >

              <div>
                <div className="text-red-400 text-2xl mb-3">
                  “
                </div>

                <p className="text-[13px] leading-7 text-gray-300">
                  {review.text}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center">

                <div>
                  <h4 className="text-sm font-bold text-white">
                    {review.name}
                  </h4>

                  <p className="text-[11px] text-gray-400 mt-1">
                    {review.role}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-red-400 text-sm font-bold">
                    {review.rating === "VENDOR" ? "✓ VENDOR" : "★ " + review.rating}
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
