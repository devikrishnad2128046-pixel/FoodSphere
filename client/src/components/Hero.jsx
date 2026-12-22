import React from "react";

function Hero() {
  return (
    <section className="bg-[#210c10] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-14">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          <div className="flex flex-col gap-5">

            <div className="inline-flex items-center gap-2 border border-white/25 rounded-full px-3 py-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              <p className="text-[10px] tracking-wider">
                48 PARTNER HOTELS • LIVE FOOD RESCUE
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-tight">
              Good Food Deserves a Second Chance.
            </h1>

            <p className="text-gray-300 text-sm sm:text-base leading-7 max-w-xl">
              Connecting partner hotels with local diners to rescue freshly
              prepared surplus meals at reduced prices—cutting kitchen waste
              while keeping every plate allergen-safe.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#food"
                className="bg-[#b52125] px-5 py-3 rounded-md text-sm font-semibold hover:bg-red-600"
              >
                🍴 Explore Available Meals
              </a>

              <a
                href="#impact"
                className="border border-white/40 px-5 py-3 rounded-md text-sm hover:bg-white hover:text-black"
              >
                Our Impact →
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="search"
                placeholder="Search hotel kitchens, dishes, or neighborhoods"
                className="flex-1 min-w-0 bg-[#160c10] border border-white/20 rounded-md px-4 py-3 text-sm outline-none"
              />

              <button className="border border-white/30 rounded-md px-5 py-3 text-sm">
                Search
              </button>
            </div>

          </div>

          <div className="relative w-full max-w-[560px] mx-auto py-5">

            <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl">

              <img
                src="/images/hero-food.jpg"
                alt="Freshly prepared food"
                className="w-full h-[280px] sm:h-[360px] lg:h-[410px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

              <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between gap-3">
                <p className="text-xs">
                  Grand Courtyard Kitchen · Verified Partner
                </p>

                <p className="text-[10px]">OPEN UNTIL 22:00</p>
              </div>

            </div>

            <div className="absolute top-0 left-0 sm:-left-4 bg-[#171317] border border-white/20 rounded-xl p-3 flex items-center gap-3 shadow-xl">
              <span className="text-xl">🍲</span>

              <div>
                <h3 className="font-bold text-lg">12,480+</h3>
                <p className="text-[10px] text-gray-400">
                  Meals rescued to date
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 right-2 bg-[#171317] border border-white/20 rounded-xl p-3 flex items-center gap-3 shadow-xl">
              <span className="text-xl">🥗</span>

              <div>
                <h3 className="font-bold">68.4%</h3>
                <p className="text-[10px] text-gray-400">
                  Kitchen waste reduced
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;