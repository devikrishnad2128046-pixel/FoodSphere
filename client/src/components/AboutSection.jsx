import React from "react";

function AboutSection() {
  return (
    <div className="w-full overflow-hidden">

      {/* ABOUT HERO */}
      <section className="relative bg-gradient-to-r from-[#260b10] via-[#350d14] to-[#7d111b] text-white">

        <div className="max-w-[960px] mx-auto px-6 py-10 md:py-14">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* LEFT CONTENT */}
            <div>
              <div className="inline-flex items-center gap-2 border border-white/30 bg-white/5 rounded-full px-3 py-1.5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                <p className="text-[9px] tracking-wider text-gray-300">
                  ABOUT PLATEWELL · FOOD MANAGEMENT PLATFORM
                </p>
              </div>

              <h1 className="text-[30px] md:text-[36px] leading-[1.12] font-bold tracking-tight">
                Built to cut kitchen
                <br />
                waste and make
                <br />
                every order safer.
              </h1>

              <p className="text-[11px] leading-[1.7] text-gray-300 mt-4 max-w-[440px]">
                Platewell unites diners, partner hotel kitchens, and platform
                administrators in one modern system—combining real-time Food
                Rescue surplus listings with automated Allergy Alert protection.
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                <a
                  href="#food"
                  className="bg-[#c9252b] hover:bg-[#e02d33] text-white text-[10px] font-semibold px-4 py-3 rounded-md transition-all duration-300 hover:-translate-y-1"
                >
                  ⚒ Explore Available Meals
                </a>

                <a
                  href="#contact"
                  className="border border-white/50 hover:bg-white/10 text-white text-[10px] font-semibold px-4 py-3 rounded-md transition-all duration-300 hover:-translate-y-1"
                >
                  Partner With Us →
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-full">
              <div className="rounded-md overflow-hidden border border-white/20 shadow-2xl">

                <img
                  src="/images/herb-chicken.jpg"
                  alt="Chef preparing a fresh meal"
                  className="w-full h-[300px] object-cover"
                />

                <div className="bg-[#111016] px-3 py-3 flex justify-between items-center">
                  <p className="text-[8px] text-gray-300">
                    48 Verified Hotel Kitchens · Zero-Waste Operations
                  </p>

                  <p className="text-[8px] font-bold text-white">
                    99.9% UPTIME
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#100e12] text-white">

        <div className="max-w-[960px] mx-auto px-6 py-10 md:py-14">

          <div className="mb-6">
            <p className="text-[8px] tracking-widest text-gray-400 mb-1">
              MISSION &amp; VISION
            </p>

            <h2 className="text-[22px] font-bold">
              Why we built Platewell
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[2.1fr_1fr_1fr] gap-4">

            {/* MISSION */}
            <div className="relative bg-[#17151b] border border-[#48232a] rounded-md p-5 min-h-[145px] transition-all duration-300 hover:-translate-y-1 hover:border-[#a91e20]">

              <div className="flex justify-between items-center">
                <div className="w-8 h-8 rounded-md bg-[#c92329] flex items-center justify-center text-white text-sm">
                  ⚑
                </div>

                <span className="text-[7px] text-red-400 bg-red-900/20 px-2 py-1">
                  CORE PURPOSE
                </span>
              </div>

              <h3 className="text-[13px] font-semibold mt-4">
                Our Mission
              </h3>

              <p className="text-[9px] leading-[1.6] text-gray-400 mt-2">
                Simplify hotel food ordering while turning daily kitchen
                surplus into affordable, allergen-verified meals for local
                communities.
              </p>
            </div>

            {/* VISION */}
            <div className="bg-[#17151b] border border-[#48232a] rounded-md p-5 min-h-[145px] transition-all duration-300 hover:-translate-y-1 hover:border-[#a91e20]">

              <div className="w-8 h-8 rounded-md bg-[#c92329] flex items-center justify-center text-white text-sm">
                ◎
              </div>

              <h3 className="text-[13px] font-semibold mt-4">
                Our Vision
              </h3>

              <p className="text-[9px] leading-[1.6] text-gray-400 mt-2">
                Zero edible hotel meals wasted and complete ingredient clarity.
              </p>
            </div>

            {/* GOAL */}
            <div className="bg-[#17151b] border border-[#48232a] rounded-md p-5 min-h-[145px] transition-all duration-300 hover:-translate-y-1 hover:border-[#a91e20]">

              <div className="w-8 h-8 rounded-md bg-[#c92329] flex items-center justify-center text-white text-sm">
                ◉
              </div>

              <h3 className="text-[13px] font-semibold mt-4">
                Our Goal
              </h3>

              <p className="text-[9px] leading-[1.6] text-gray-400 mt-2">
                Recover 25,000 kg of surplus food this quarter with 100%
                allergen screening.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default AboutSection;