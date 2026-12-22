import React from "react";

function AllergyProfile() {
  return (
    <section className="bg-[#100b10] text-white px-4 sm:px-8 py-8">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT CONTENT */}

        <div>

          <p className="text-[9px] text-red-400 tracking-widest">
            YOUR SAFETY MATTERS
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-3 leading-snug">
            Every ingredient checked against your profile before checkout.
          </h2>

          <p className="text-gray-400 text-xs leading-5 mt-3">
            Every meal is carefully checked against your dietary
            preferences and allergy profile to help you make
            safer food choices.
          </p>

          <p className="text-gray-500 text-[10px] mt-4">
            Your dietary information helps us personalize
            recommendations and identify potential allergens.
          </p>

        </div>

        {/* RIGHT CONTENT */}

        <div className="border border-[#63313d] bg-[#171116] p-4 rounded-sm">

          <div className="flex justify-between items-center">

            <h3 className="text-sm font-bold">
              Dietary Safety Check
            </h3>

            <span className="text-[9px] text-green-400">
              ● VERIFIED
            </span>

          </div>

          <div className="bg-[#2a171d] border border-[#67313d] p-3 mt-4">

            <p className="text-[10px] font-semibold text-red-300">
              ⚠ Allergy Information
            </p>

            <p className="text-[10px] text-gray-300 mt-2 leading-5">
              Check the ingredients and allergen information
              before placing your order.
            </p>

          </div>

          <div className="mt-4 space-y-3">

            <div className="flex justify-between text-[10px]">
              <span className="text-gray-400">
                Ingredient verification
              </span>

              <span className="text-green-400">
                ✓ Checked
              </span>
            </div>

            <div className="flex justify-between text-[10px]">
              <span className="text-gray-400">
                Dietary preferences
              </span>

              <span className="text-green-400">
                ✓ Matched
              </span>
            </div>

            <div className="flex justify-between text-[10px]">
              <span className="text-gray-400">
                Allergen information
              </span>

              <span className="text-red-400">
                Review required
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AllergyProfile;