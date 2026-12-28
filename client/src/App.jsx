import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/landingPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import LoginPage from "./pages/Loginpage";
import RegisterPage from "./pages/Registerpage";
import ContactPage from "./pages/ContactPage";
import Navbar from "./components/Navbar";
import BlogDetails from "./pages/BlogDetails";
import CartPage from "./pages/CartPage";
import FoodMenu from "./pages/FoodMenu";
import FoodRescue from "./pages/FoodRescue";

import { CartProvider } from "./context/CartContext";

function GetStartedPage() {
  return (
    <>
      
      <div className="min-h-screen bg-[#100e11] text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Get Started Page</h1>
      </div>
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar overlay />
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/food-menu" element={<FoodMenu />} />

          <Route path="/food-rescue" element={<FoodRescue />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/blog" element={<BlogPage />} />

          <Route path="/blog/:id" element={<BlogDetails />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

          <Route path="/get-started" element={<GetStartedPage />} />

          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;