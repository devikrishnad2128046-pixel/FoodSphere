import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AvailableFood from "../components/AvailableFood";
import Impact from "../components/Impact";

import FoodRecommendations from "../components/FoodRecommendations";
import DietaryCheck from "../components/DietaryCheck";
import AllergyProfile from "../components/AllergyProfile";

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

    </main>
  );
}

export default LandingPage;