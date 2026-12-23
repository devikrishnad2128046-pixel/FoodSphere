import React from "react";

const surplusMeal = "/images/grain-bowl.jpg";
const ingredientProtection = "/images/ingredient-ptotect.jpg";
const kitchenMeal1 = "/images/herb-chicken.jpg";
const kitchenMeal2 = "/images/pastry-box.jpg";
const kitchenMeal3 = "/images/kitchen-meal-1.jpg";
const kitchenMeal4 = "/images/kitchen-meal-2.jpg";

const meals = [
  {
    image: kitchenMeal1,
    name: "Coconut Chickpea Curry",
    detail: "Freshly prepared partner-kitchen meal",
  },
  {
    image: kitchenMeal2,
    name: "Wild Mushroom Cream",
    detail: "Freshly prepared partner-kitchen meal",
  },
  {
    image: kitchenMeal3,
    name: "Roasted Herb Meal Bowl",
    detail: "Freshly prepared partner-kitchen meal",
  },
  {
    image: kitchenMeal4,
    name: "Artisan Pantry Bread",
    detail: "Freshly prepared partner-kitchen meal",
  },
];

function FeaturePoints({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-[10px] leading-4 text-[#aaa6ad]"
        >
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#8b8790] text-[9px] text-[#d5d0d8]">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PlatewellFeatures() {
  return (
    <main className="w-full overflow-hidden bg-[#100e12] text-white">

      {/* TWO BREAKTHROUGHS */}
      <section className="border-[4px] border-dashed border-[#8b78d8] px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[840px]">

          <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#aaa3ad]">
            FOOD RESCUE · ALLERGY ALERT
          </p>

          <h2 className="mb-8 max-w-[440px] text-[25px] font-bold leading-[1.12] tracking-[-0.6px] md:text-[30px]">
            Two breakthroughs
            <br />
            that set Platewell apart
          </h2>

          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-6">

            <div>
              <img
                src={surplusMeal}
                alt="Fresh surplus meal in a bowl"
                className="h-[220px] w-full object-cover"
              />

              <div className="mt-2 flex items-center justify-between text-[8px] text-[#aaa6ad]">
                <span>Fresh meals from partner hotel kitchens</span>
                <span className="bg-[#a51e27] px-2 py-1 font-semibold text-white">
                  FOOD RESCUE
                </span>
              </div>
            </div>

            <div>
              <span className="inline-block bg-[#a51e27] px-2 py-1 text-[8px] font-semibold uppercase tracking-wide">
                Food rescue
              </span>

              <h3 className="mt-3 text-[20px] font-bold leading-[1.2]">
                Surplus hotel food
                <br />
                at reduced prices
              </h3>

              <p className="mt-3 text-[10px] leading-[1.7] text-[#aaa6ad]">
                Instead of throwing away quality meals, we make them available
                at reduced prices through partner kitchens, helping good food
                reach more people.
              </p>

              <FeaturePoints
                items={[
                  "Fresh surplus meals from verified hotel kitchens",
                  "Affordable prices for everyday customers",
                  "A simple way to reduce avoidable food waste",
                ]}
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-6">

            <div className="md:pr-2">
              <span className="inline-block bg-[#a51e27] px-2 py-1 text-[8px] font-semibold uppercase tracking-wide">
                Allergy alert
              </span>

              <h3 className="mt-3 text-[20px] font-bold leading-[1.2]">
                Ingredient-level protection
                <br />
                before checkout
              </h3>

              <p className="mt-3 text-[10px] leading-[1.7] text-[#aaa6ad]">
                Clear ingredient information helps diners understand what is
                in each meal and make safer, more informed choices before
                placing an order.
              </p>

              <FeaturePoints
                items={[
                  "Ingredient details shown before ordering",
                  "Allergen information made easy to review",
                  "More confidence at every checkout",
                ]}
              />
            </div>

            <div>
              <img
                src={ingredientProtection}
                alt="Prepared salmon meal with vegetables"
                className="h-[220px] w-full object-cover"
              />

              <div className="flex items-center gap-2 bg-[#8f1d25] px-3 py-3 text-[9px] leading-4 text-white">
                <span className="text-base">△</span>
                <span>
                  Ingredient and allergen information available before checkout.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* REAL MEALS */}
      <section className="border-x-[4px] border-b-[4px] border-dashed border-[#8b78d8] px-5 py-12 md:px-10">

        <div className="mx-auto max-w-[840px]">

          <div className="mb-7 flex items-end justify-between gap-4">

            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#aaa3ad]">
                FROM OUR PARTNER KITCHENS
              </p>

              <h2 className="max-w-[440px] text-[25px] font-bold leading-[1.12] tracking-[-0.6px] md:text-[30px]">
                Real meals rescued
                <br />
                from partner kitchens
              </h2>
            </div>

            <span className="mb-1 hidden text-[9px] text-[#c8c1ce] sm:block">
              EXPLORE AVAILABLE MEALS&nbsp; →
            </span>

          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">

            {meals.map((meal) => (
              <article
                key={meal.name}
                className="overflow-hidden border border-[#413941] bg-[#17141a]"
              >
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="h-[125px] w-full object-cover"
                />

                <div className="p-3">
                  <p className="text-[11px] font-semibold leading-[1.35] text-white">
                    {meal.name}
                  </p>

                  <p className="mt-2 text-[8px] leading-[1.5] text-[#99939d]">
                    {meal.detail}
                  </p>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
}