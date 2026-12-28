import React from "react";
import { AlertTriangle, Check, ChevronRight, ShieldCheck } from "lucide-react";

function AllergyProfile() {
  return (
    <section className="relative overflow-hidden bg-[#100b10] px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-red-700/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-700/10 blur-[150px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

        {/* LEFT CONTENT */}

        <div className="max-w-xl">

          <p className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[2px] text-red-300">
            <ShieldCheck size={13} />
            YOUR SAFETY MATTERS
          </p>

          <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Every ingredient checked before your <span className="text-red-400">checkout.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
            Every meal is carefully checked against your dietary
            preferences and allergy profile to help you make
            safer food choices.
          </p>

          <div className="mt-8 flex items-center gap-3 text-xs font-semibold text-gray-300">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-green-400/20 bg-green-500/10 text-green-400">
              <Check size={17} />
            </span>
            Personalised safety checks for every order
          </div>

          <p className="mt-5 max-w-md text-xs leading-6 text-gray-500">
            Your dietary information helps us personalize
            recommendations and identify potential allergens.
          </p>

        </div>

        {/* RIGHT CONTENT */}

        <div className="rounded-[28px] border border-white/10 bg-[#171116]/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-7">

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-gray-500">LIVE PROTECTION</p>
              <h3 className="mt-2 text-xl font-black sm:text-2xl">
                Dietary Safety Check
              </h3>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-green-400/20 bg-green-500/10 px-3 py-1.5 text-[9px] font-bold tracking-wider text-green-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
              VERIFIED
            </span>

          </div>

          <div className="mt-6 flex gap-3 rounded-2xl border border-red-400/20 bg-gradient-to-br from-red-500/15 to-red-950/20 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-300">
              <AlertTriangle size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-red-200">
                Allergy information
              </p>

              <p className="mt-1.5 text-xs leading-5 text-gray-300">
                Check ingredients and allergen details before placing your order.
              </p>
            </div>

          </div>

          <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] px-4">

            <div className="flex items-center justify-between gap-4 py-4 text-xs">
              <span className="text-gray-400">
                Ingredient verification
              </span>

              <span className="inline-flex items-center gap-1.5 font-semibold text-green-400">
                <Check size={14} /> Checked
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 py-4 text-xs">
              <span className="text-gray-400">
                Dietary preferences
              </span>

              <span className="inline-flex items-center gap-1.5 font-semibold text-green-400">
                <Check size={14} /> Matched
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 py-4 text-xs">
              <span className="text-gray-400">
                Allergen information
              </span>

              <span className="inline-flex items-center gap-1.5 font-semibold text-red-400">
                <AlertTriangle size={14} />
                Review required
              </span>
            </div>

          </div>

          <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs font-bold text-white transition hover:border-red-400/40 hover:bg-red-500/10">
            Review dietary profile
            <ChevronRight size={15} />
          </button>

        </div>

      </div>

    </section>
  );
}

export default AllergyProfile;
