
import React from "react";

function Hero() {
  return (
    <>
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(35px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeLeft {
            from {
              opacity: 0;
              transform: translateX(-40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes floatImage {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-12px);
            }
          }

          @keyframes glow {
            0%, 100% {
              opacity: 0.35;
              transform: scale(1);
            }
            50% {
              opacity: 0.7;
              transform: scale(1.15);
            }
          }

          @keyframes floatCard {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          .hero-badge {
            animation: fadeUp 0.8s ease both;
          }

          .hero-heading {
            animation: fadeLeft 1s ease 0.15s both;
          }

          .hero-description {
            animation: fadeUp 1s ease 0.35s both;
          }

          .hero-buttons {
            animation: fadeUp 1s ease 0.5s both;
          }

          .hero-search {
            animation: fadeUp 1s ease 0.65s both;
          }

          .hero-note {
            animation: fadeUp 1s ease 0.8s both;
          }

          .hero-image-animation {
            animation: fadeUp 1.1s ease 0.3s both;
          }

          .hero-floating-image {
            animation: floatImage 5s ease-in-out infinite;
          }

          .hero-stat-one {
            animation: fadeLeft 1s ease 0.8s both,
                       floatCard 4s ease-in-out 2s infinite;
          }

          .hero-stat-two {
            animation: fadeUp 1s ease 1s both,
                       floatCard 4.5s ease-in-out 2.5s infinite;
          }

          .hero-glow {
            animation: glow 5s ease-in-out infinite;
          }

          .hero-premium-button {
            transition: all 0.35s ease;
          }

          .hero-premium-button:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 30px rgba(181, 33, 37, 0.4);
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-badge,
            .hero-heading,
            .hero-description,
            .hero-buttons,
            .hero-search,
            .hero-note,
            .hero-image-animation,
            .hero-floating-image,
            .hero-stat-one,
            .hero-stat-two,
            .hero-glow {
              animation: none !important;
            }
          }
        `}
      </style>

      <section className="relative bg-[#210c10] text-white overflow-hidden">

        {/* Background Effects */}
        <div className="hero-glow absolute top-0 right-0 w-[400px] h-[400px] bg-red-900/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 md:py-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="flex flex-col gap-6">

              <div className="hero-badge inline-flex items-center gap-3 border border-red-400/20 bg-red-500/5 rounded-full px-4 py-2 w-fit">

                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
                </span>

                <p className="text-[10px] sm:text-xs tracking-[1.5px] font-semibold text-gray-300">
                  48 PARTNER HOTELS • LIVE FOOD RESCUE
                </p>

              </div>

              <h1 className="hero-heading text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.12] tracking-[-1.5px]">

                Good Food
                <br />

                <span className="text-[#d94b4f]">
                  Deserves a
                </span>

                <br />

                Second Chance.

              </h1>

              <p className="hero-description text-gray-300 text-sm sm:text-base leading-8 max-w-xl">
                Connecting partner hotels with local diners to rescue freshly
                prepared surplus meals at reduced prices — cutting kitchen waste
                while keeping every plate allergen-safe.
              </p>

              {/* BUTTONS */}
              <div className="hero-buttons flex flex-wrap gap-4 mt-1">

                <a
                  href="#food"
                  className="hero-premium-button group bg-[#b52125] px-6 py-3.5 rounded-lg text-sm font-bold shadow-lg shadow-red-950/30 hover:bg-[#d12a30]"
                >
                  🍴 Explore Available Meals
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>

                <a
                  href="#impact"
                  className="hero-premium-button border border-white/20 bg-white/[0.04] px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-white/10 hover:border-white/40"
                >
                  Our Impact →
                </a>

              </div>

              {/* SEARCH */}
              <div className="hero-search flex flex-col sm:flex-row gap-2 mt-3 p-2 rounded-xl border border-white/10 bg-[#160c10]/80 shadow-xl">

                <div className="flex items-center gap-3 flex-1 px-3">

                  <span className="text-gray-400 text-lg">⌕</span>

                  <input
                    type="search"
                    placeholder="Search hotels, dishes, or neighborhoods"
                    className="w-full bg-transparent py-2 text-sm text-white placeholder:text-gray-500 outline-none"
                  />

                </div>

                <button className="hero-premium-button bg-[#b52125] hover:bg-[#d12a30] px-7 py-3 rounded-lg text-sm font-bold">
                  Search
                </button>

              </div>

              <p className="hero-note text-[11px] text-gray-500 mt-1">
                ✦ Discover fresh meals. Save money. Reduce food waste.
              </p>

            </div>

            {/* RIGHT IMAGE */}
            <div className="hero-image-animation relative w-full max-w-[560px] mx-auto lg:ml-auto py-6">

              <div className="hero-floating-image relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/40 group">

                <img
                  src="/images/hero-food.jpg"
                  alt="Freshly prepared food"
                  className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

                <div className="absolute top-5 right-5 bg-black/50 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 flex items-center gap-2">

                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>

                  <span className="text-[10px] font-bold tracking-wider">
                    VERIFIED KITCHEN
                  </span>

                </div>

                <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6 flex justify-between items-end gap-3">

                  <div>
                    <p className="text-[10px] text-gray-300 tracking-wider mb-2">
                      FEATURED PARTNER
                    </p>

                    <h3 className="text-base sm:text-lg font-bold">
                      Grand Courtyard Kitchen
                    </h3>

                    <p className="text-xs text-gray-300 mt-1">
                      Fresh meals · Verified Partner
                    </p>
                  </div>

                  <span className="text-[10px] whitespace-nowrap bg-white/15 backdrop-blur-md px-3 py-2 rounded-lg border border-white/20">
                    OPEN UNTIL 22:00
                  </span>

                </div>

              </div>

              {/* STAT CARD 1 */}
              <div className="hero-stat-one absolute top-0 left-0 sm:-left-5 bg-[#1c1216] border border-white/10 rounded-2xl p-4 flex items-center gap-3 shadow-2xl">

                <div className="w-11 h-11 rounded-xl bg-red-500/15 flex items-center justify-center text-xl">
                  🍲
                </div>

                <div>
                  <h3 className="font-extrabold text-xl">
                    12,480+
                  </h3>

                  <p className="text-[10px] text-gray-400">
                    Meals rescued to date
                  </p>
                </div>

              </div>

              {/* STAT CARD 2 */}
              <div className="hero-stat-two absolute bottom-0 right-0 bg-[#1c1216] border border-white/10 rounded-2xl p-4 flex items-center gap-3 shadow-2xl">

                <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-xl">
                  🥗
                </div>

                <div>
                  <h3 className="font-extrabold text-xl">
                    68.4%
                  </h3>

                  <p className="text-[10px] text-gray-400">
                    Kitchen waste reduced
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Hero;
