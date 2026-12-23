import React from "react";
import { Users, Store, ShieldCheck, ArrowRight } from "lucide-react";

const workflowCards = [
  {
    icon: Users,
    title: "Diners (User Module)",
    badge: "PRIMARY ROLE",
    description:
      "Search, order and track meals easily. Browse restaurants, inspect meal details, pricing and ingredients, add to cart, pay online and track order status. Includes allergy alerts.",
    link: "Explore diner features",
    featured: true,
  },
  {
    icon: Store,
    title: "Hotel Managers (Vendor)",
    description:
      "Manage menus & Food Rescue. Update hotel profiles, publish dishes, pricing and availability, track orders and fulfil Food Rescue items.",
    link: "Partner your hotel",
  },
  {
    icon: ShieldCheck,
    title: "Administrators (Admin)",
    description:
      "Monitor diners & partners. Oversee platform activity, verify vendor accounts, review food listings and audit payment records.",
    link: "View system modules",
  },
];

function WorkflowCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="flex h-full min-w-0 flex-col border border-[#493039] bg-[#100d11] p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center bg-[#a51f2b] text-white">
          <Icon size={22} />
        </span>

        {item.badge && (
          <span className="text-xs font-semibold text-[#d34b59]">
            {item.badge}
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold leading-tight text-white">
        {item.title}
      </h3>

      <p className="mt-4 flex-1 text-sm leading-7 text-[#a8a0a5]">
        {item.description}
      </p>

      <div className="mt-8 flex items-center justify-between border-t border-[#38272e] pt-5">
        <span className="text-sm font-medium text-white">
          {item.link}
        </span>
        <ArrowRight size={18} className="text-white" />
      </div>
    </article>
  );
}

export default function WorkflowSection() {
  return (
    <section className="min-h-screen w-full bg-[#0d0b0e] px-6 py-16 font-sans text-white md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-none">
        <p className="text-xs font-bold tracking-[2px] text-[#aaa1a7]">
          BUILT FOR THE REAL WORLD
        </p>

        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          One connected workflow for
          <br />
          diners, hotel kitchens, and admins.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
          {workflowCards.map((item) => (
            <div
              key={item.title}
              className={item.featured ? "md:col-span-2" : "md:col-span-1"}
            >
              <WorkflowCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}