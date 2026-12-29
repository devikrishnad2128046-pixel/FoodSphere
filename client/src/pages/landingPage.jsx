import React from "react";
import { motion } from "framer-motion";

import Hero from "../components/Hero";
import FoodCategories from "../components/FoodCategories";
import AvailableFood from "../components/AvailableFood";
import Impact from "../components/Impact";
import FoodRecommendations from "../components/FoodRecommendations";
import DietaryCheck from "../components/DietaryCheck";
import AllergyProfile from "../components/AllergyProfile";
import WorkflowSection from "../components/WorkflowSection";
import PartnerTestimonials from "../components/PartnerTestimonials";
import Footer from "../components/Footer";
import RescueCard from "../components/rescue/RescueCard";
import { useRescue } from "../context/RescueContext";
import { Link } from "react-router-dom";

// SCROLL REVEAL ANIMATION

const reveal = {
  hidden: {
    opacity: 0,
    y: 70,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function AnimatedSection({ children, className = "" }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      className={`relative ${className}`}
    >
      <motion.div variants={reveal}>
        {children}
      </motion.div>
    </motion.section>
  );
}

function LandingPage() {
  const { listings } = useRescue();
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#100d10] text-white">

      {/* GLOBAL BACKGROUND EFFECTS */}

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-48 top-40 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-48 top-[45%] h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[150px]"
        />

      </div>

      {/* HERO SECTION */}

      <div className="relative z-10">
        <Hero />
      </div>

      <AnimatedSection className="relative z-10 bg-[#171116] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-sm font-bold tracking-[3px] text-red-300">END-OF-DAY SAVINGS</p><h2 className="mt-3 text-3xl font-black md:text-5xl">Today's Food Rescue Deals</h2><p className="mt-3 text-gray-400">Safe, delicious meals rescued from today's surplus.</p></div>
            <Link to="/food-rescue" className="text-sm font-bold text-red-300 hover:underline">View all rescue deals →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{listings.slice(0, 3).map((listing) => <RescueCard key={listing.id} listing={listing} />)}</div>
        </div>
      </AnimatedSection>

      {/* VEGETARIAN AND NON-VEGETARIAN CATEGORIES */}

      <AnimatedSection className="z-10">
        <FoodCategories />
      </AnimatedSection>

      {/* ==================================
          AVAILABLE FOOD SECTION
          DISPLAY ALL 20 FOOD ITEMS
          FRONTEND STATIC DATA
      ================================== */}

      <div
        id="available-food"
        className="relative z-10 scroll-mt-28"
      >
        <AvailableFood />
      </div>

      {/* IMPACT SECTION */}

      <AnimatedSection className="z-10">
        <Impact />
      </AnimatedSection>

      {/* FOOD RECOMMENDATIONS */}

      <AnimatedSection className="z-10">
        <FoodRecommendations />
      </AnimatedSection>

      {/* ALLERGY PROFILE */}

      <AnimatedSection className="z-10">
        <AllergyProfile />
      </AnimatedSection>

      {/* DIETARY CHECK */}

      <AnimatedSection className="z-10">
        <DietaryCheck />
      </AnimatedSection>

      {/* WORKFLOW SECTION */}

      <AnimatedSection className="z-10">
        <WorkflowSection />
      </AnimatedSection>

      {/* PARTNER TESTIMONIALS */}

      <AnimatedSection className="z-10">
        <PartnerTestimonials />
      </AnimatedSection>

      {/* FOOTER */}

      <div className="relative z-10">
        <Footer />
      </div>

    </main>
  );
}

export default LandingPage;
