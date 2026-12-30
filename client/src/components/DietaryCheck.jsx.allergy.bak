import React from "react";
import { ArrowRight, ClipboardCheck, ShoppingBag, Trash2 } from "lucide-react";

function DietaryCheck() {
  return (
    <section className="relative overflow-hidden bg-[#100b10] px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-red-700/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-orange-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl rounded-[28px] border border-white/10 bg-[#171116]/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-red-300">
              <ClipboardCheck size={14} />
              YOUR PERSONALIZED ORDER
            </p>

            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Your Order & Dietary Check
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Review your selections and complete your safety check before payment.
            </p>

          </div>

          <div className="flex flex-wrap gap-2 text-[9px] font-bold tracking-wider">

            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-3 py-2 text-red-300">
              <ShoppingBag size={12} />
              CART (1)
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-gray-400">
              DIETARY
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-gray-400">
              CHECKOUT
            </span>

          </div>

        </div>

        <div className="mt-7 flex min-h-[150px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-5 py-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-gray-500">
            <ShoppingBag size={22} />
          </div>

          <p className="mt-4 text-sm font-semibold text-gray-300">
            Your cart is empty. Add a meal to continue your order.
          </p>

          <p className="mt-1 text-xs text-gray-500">Your personalized dietary checks will appear here.</p>

        </div>

        <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-[10px] font-bold tracking-[2px] text-gray-500">
              Estimated Total
            </p>

            <h3 className="mt-1 text-3xl font-black">
              $0.00
            </h3>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-white">
              <Trash2 size={14} />
              Clear
            </button>

            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-red-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-red-700/30">
              Proceed to Pay
              <ArrowRight size={15} />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DietaryCheck;
