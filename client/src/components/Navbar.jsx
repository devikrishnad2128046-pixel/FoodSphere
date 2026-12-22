import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#a91e20] border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl">🍴</span>
          <h1 className="text-white font-bold text-lg">
            Platewell
          </h1>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white">
          <a href="#" className="hover:text-yellow-200 transition">
            Home
          </a>

          <a href="#" className="hover:text-yellow-200 transition">
            About
          </a>

          <a href="#" className="hover:text-yellow-200 transition">
            Contact
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block border border-white/50 text-white px-5 py-2 rounded-md text-sm hover:bg-white hover:text-red-700 transition">
            Login
          </button>

          <button className="bg-[#d42c2e] text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-red-500 transition">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;