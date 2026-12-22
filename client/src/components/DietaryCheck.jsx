import React from "react";

function DietaryCheck() {
  return (
    <section className="bg-[#100b10] px-4 sm:px-8 py-5 text-white">

      <div className="max-w-6xl mx-auto border border-[#63313d] bg-[#171116] p-4 rounded-sm">

        <div className="flex justify-between items-center flex-wrap gap-3">

          <div>
            <p className="text-[9px] text-gray-400">
              YOUR PERSONALIZED ORDER
            </p>

            <h2 className="text-sm font-bold mt-1">
              Your Order & Dietary Check
            </h2>

          </div>

          <div className="flex gap-2 text-[9px]">

            <span className="bg-red-700 px-2 py-1 rounded">
              CART (1)
            </span>

            <span className="border border-gray-600 px-2 py-1">
              DIETARY
            </span>

            <span className="border border-gray-600 px-2 py-1">
              CHECKOUT
            </span>

          </div>

        </div>

        <div className="border border-[#49313b] mt-4 p-3">

          <p className="text-[10px] text-gray-400">
            Your cart is empty. Add a meal to continue your order.
          </p>

        </div>

        <div className="flex justify-between items-center mt-4 flex-wrap gap-3">

          <div>
            <p className="text-[10px] text-gray-400">
              Estimated Total
            </p>

            <h3 className="text-lg font-bold">
              $0.00
            </h3>
          </div>

          <div className="flex gap-2">

            <button className="border border-gray-600 px-3 py-2 text-[10px]">
              Clear
            </button>

            <button className="bg-[#ad1e2b] px-4 py-2 text-[10px] font-semibold">
              Proceed to Pay →
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DietaryCheck;