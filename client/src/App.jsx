import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/landingPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/Loginpage";
import RegisterPage from "./pages/Registerpage";
import ContactPage from "./pages/ContactPage";
import Navbar from "./components/Navbar";

function GetStartedPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#100e11] text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Get Started Page</h1>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route path="/get-started" element={<GetStartedPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;