import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AvailableFood from "../components/AvailableFood";
import Impact from "../components/Impact";
import FoodRecommendations from "../components/FoodRecommendations";
import DietaryCheck from "../components/DietaryCheck";
import AllergyProfile from "../components/AllergyProfile";
import WorkflowSection from "../components/WorkflowSection";
import PartnerTestimonials from "../components/PartnerTestimonials";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />

      <Hero />

      <AvailableFood />

      <Impact />

      <FoodRecommendations />

      <DietaryCheck />

      <AllergyProfile />

      <WorkflowSection />

      <PartnerTestimonials />

      <Footer />
    </main>
  );
}

export default LandingPage;