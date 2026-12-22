import React from "react";
import ImpactCard from "./ImpactCard";

function Impact() {
  return (
    <section
      id="impact"
      className="bg-[#350b10] text-white px-5 sm:px-8 lg:px-10 py-14"
    >

      <div className="max-w-7xl mx-auto">

        <p className="text-xs text-gray-300 tracking-wider">
          FOOD WITH A BIGGER PURPOSE
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mt-3 mb-7">
          Measured impact across every rescued meal
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          <ImpactCard
            title="TOTAL FOOD SAVED"
            value="12,480 kg"
            description="Surplus food rescued and redirected to diners instead of discarded after service."
          />

          <ImpactCard
            title="MONEY SAVED"
            value="$94,320"
            description="Saved by diners through Food Rescue discounts."
          />

          <ImpactCard
            title="PARTNER HOTELS"
            value="48"
            description="Local hotel partners helping reduce food waste."
          />

          <ImpactCard
            title="MEALS RECOVERED"
            value="68.4%"
            description="Kitchen surplus recovery progress."
          />

        </div>

        <div className="bg-[#191519] border border-[#594044] rounded-xl p-5 mt-5">

          <div className="flex flex-wrap justify-between gap-2 text-xs">
            <span>Quarterly Surplus Recovery Goal</span>
            <span>12,480 / 18,000 KG</span>
          </div>

          <div className="bg-gray-700 h-2 rounded-full mt-4 overflow-hidden">

            <div className="bg-red-600 w-[69.3%] h-full rounded-full"></div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Impact;