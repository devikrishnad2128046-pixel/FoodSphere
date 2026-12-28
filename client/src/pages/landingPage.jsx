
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

      {/* HERO */}
      <div className="relative z-10">
        <Hero />
      </div>

      {/* FOOD CATEGORIES */}
      <AnimatedSection className="z-10">
        <FoodCategories />
      </AnimatedSection>

      {/* AVAILABLE FOOD */}
      <AnimatedSection className="z-10">
        <AvailableFood />
      </AnimatedSection>

      {/* IMPACT */}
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

      {/* WORKFLOW */}
      <AnimatedSection className="z-10">
        <WorkflowSection />
      </AnimatedSection>

      {/* TESTIMONIALS */}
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
