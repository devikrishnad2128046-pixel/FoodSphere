import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { checkAllergy, checkDietary } from "../utils/allergyCheck";
import { ArrowRight, ClipboardCheck, ShoppingBag, Trash2 } from "lucide-react";

function DietaryCheck() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  let profile = {};

  try {
    profile = JSON.parse(
      localStorage.getItem("foodsphereProfile") || "{}"
    ) || {};
  } catch {
    profile = {};
  }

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
              CART ({totalItems})
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-gray-400">
              DIETARY
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-gray-400">
              CHECKOUT
            </span>

          </div>

        </div>

        <div className="mt-7 space-y-4">

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-gray-400">
              Your cart is empty. Add a meal to continue.
            </div>
          ) : (
            cartItems.map((food, index) => {
              const allergy = checkAllergy(food, profile.allergies);
              const dietary = checkDietary(food, profile.preference);

              return (
                <div
                  key={food.id || food._id || index}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex items-center gap-4">

                    {food.image && (
                      <img
                        src={food.image}
                        alt={food.foodName || food.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                    )}

                    <div className="flex-1">
                      <h3 className="font-bold text-white">
                        {food.foodName || food.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {food.foodType || "Food type unknown"}
                        {" | Qty: "}{food.quantity}
                      </p>

                      <p className="mt-1 font-bold text-red-400">
                        ₹{(Number(food.price) * food.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {allergy.hasWarning && (
                    <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
                      Allergy Alert: Possible match —
                      {" "}{allergy.matches.join(", ")}
                    </div>
                  )}

                  {allergy.needsReview && (
                    <div className="mt-3 rounded-xl bg-yellow-500/10 p-3 text-xs text-yellow-300">
                      Allergen information is incomplete or unverified.
                      Confirm ingredients and cross-contact risks with the hotel.
                    </div>
                  )}

                  {!profile.allergies?.trim() && (
                    <p className="mt-3 text-xs text-yellow-300">
                      No allergies recorded in your profile.
                    </p>
                  )}

                  <p className={`mt-3 text-sm ${
                    dietary === "Mismatch"
                      ? "text-red-400"
                      : "text-gray-300"
                  }`}>
                    Dietary Check: {dietary}
                  </p>
                </div>
              );
            })
          )}

          <p className="text-xs text-gray-400">
            Demo allergy checks are not a guarantee of food safety.
          </p>

        </div>

        <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-[10px] font-bold tracking-[2px] text-gray-500">
              Estimated Total
            </p>

            <h3 className="mt-1 text-3xl font-black">
              ₹{Number(totalPrice).toFixed(2)}
            </h3>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <button type="button" onClick={clearCart} disabled={!cartItems.length} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-white">
              <Trash2 size={14} />
              Clear
            </button>

            <button type="button" onClick={() => navigate("/cart")} disabled={!cartItems.length} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-red-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-red-700/30">
              Proceed to Checkout
              <ArrowRight size={15} />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DietaryCheck;
