import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <style>
        {`
          @keyframes navbarEnter {
            from {
              opacity: 0;
              transform: translateY(-25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes logoEnter {
            from {
              opacity: 0;
              transform: scale(0.7);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes linksEnter {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .navbar-animation {
            animation: navbarEnter 0.8s ease-out both;
          }

          .logo-animation {
            animation: logoEnter 0.7s ease-out 0.2s both;
          }

          .link-animation {
            animation: linksEnter 0.6s ease-out both;
          }

          .premium-link {
            position: relative;
            transition: color 0.3s ease;
          }

          .premium-link::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -6px;
            width: 0;
            height: 2px;
            background: #fef08a;
            transition: width 0.3s ease;
          }

          .premium-link:hover::after {
            width: 100%;
          }

          .premium-button {
            transition: all 0.3s ease;
          }

          .premium-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 18px rgba(0, 0, 0, 0.2);
          }

          .premium-button:active {
            transform: scale(0.96);
          }
        `}
      </style>

      <nav className="w-full bg-[#a91e20] border-b border-white/20 navbar-animation">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 logo-animation">
            <span className="text-2xl">🍴</span>
            <h1 className="text-white font-bold text-lg">
              Platewell
            </h1>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-white">

            <Link to="/" style={{ animationDelay: "0.2s" }}
              className="premium-link link-animation hover:text-yellow-200">
              Home
            </Link>

            <Link to="/about" style={{ animationDelay: "0.35s" }}
              className="premium-link link-animation hover:text-yellow-200">
              About
            </Link>

            <Link to="/contact" style={{ animationDelay: "0.5s" }}
              className="premium-link link-animation hover:text-yellow-200">
              Contact
            </Link>

          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">

            <Link
              to="/login"
              className="hidden sm:block premium-button border border-white/50 text-white px-5 py-2 rounded-md text-sm hover:bg-white hover:text-red-700"
            >
              Login
            </Link>

            <Link
              to="/get-started"
              className="premium-button bg-[#d42c2e] text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-red-500"
            >
              Get Started
            </Link>

          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;