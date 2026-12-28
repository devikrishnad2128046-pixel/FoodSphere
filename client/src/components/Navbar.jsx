import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ overlay = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>
        {`
          @keyframes navbarEnter {
            from {
              opacity: 0;
              translate: 0 -25px;
            }
            to {
              opacity: 1;
              translate: 0 0;
            }
          }

          .navbar-animation {
            animation: navbarEnter 0.8s ease-out both;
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
            background: #ff5555;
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
            box-shadow: 0 7px 18px rgba(255, 85, 85, 0.25);
          }

          .premium-button:active {
            transform: scale(0.96);
          }
        `}
      </style>

      <nav
        className={`${overlay
          ? "fixed inset-x-0 top-5 mx-auto w-[calc(100%-2rem)] max-w-6xl  rounded-full border border-white/15 bg-[#100e11]/70 shadow-2xl shadow-black/30 backdrop-blur-xl"
          : "sticky top-0 w-full border-b border-[#493039] bg-[#100e11]/95 backdrop-blur-xl"
        } z-50 navbar-animation`}
      >
        <div className={`mx-auto flex items-center justify-between px-5 py-3.5 md:px-7 ${overlay ? "gap-4" : "max-w-7xl"}`}>

          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <span className="text-2xl">🍴</span>
            <h1 className="text-xl font-bold text-white">
              Food<span className="text-[#ff5555]">Sphere</span>
            </h1>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-6 text-sm text-white lg:flex xl:gap-7">

            <Link to="/" className="premium-link hover:text-[#ff5555]">Home</Link>

            <Link to="/food-menu" className="premium-link hover:text-[#ff5555]">Food Menu</Link>

            <Link to="/food-rescue" className="premium-link hover:text-[#ff5555]">Food Rescue</Link>

            <Link to="/about" className="premium-link hover:text-[#ff5555]">About</Link>

            <Link to="/blog" className="premium-link hover:text-[#ff5555]">Blog</Link>

            <Link to="/contact" className="premium-link hover:text-[#ff5555]">Contact</Link>

          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex items-center gap-3">

            <Link
              to="/cart"
              className="group relative flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 text-white shadow-inner shadow-white/5 transition duration-300 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-500/10 hover:text-red-200"
            >
              <ShoppingCart size={17} strokeWidth={2.2} className="transition-transform group-hover:-rotate-6" />
              <span className="hidden text-xs font-bold tracking-wide sm:block">Cart</span>

              {totalItems > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#171116] bg-[#ff5555] px-1 text-[10px] font-black text-white shadow-lg shadow-red-900/40">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              to="/login"
              className="hidden rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-bold tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 sm:block"
            >
              Login
            </Link>

            <Link
              to="/get-started"
              className="premium-button group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff5964] via-[#ed3345] to-[#b7192a] px-4 py-2.5 text-xs font-black tracking-wide text-white shadow-lg shadow-red-950/50 sm:flex"
            >
              Get Started
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className={`${overlay ? "rounded-b-[2rem] border-t border-white/10 bg-[#171116]/95" : "border-t border-white/10 bg-[#171116]"} px-6 py-5 lg:hidden`}>
            <div className="flex flex-col gap-5 text-sm text-white">

              <Link to="/" onClick={closeMenu} className="hover:text-[#ff5555]">Home</Link>

              <Link to="/food-menu" onClick={closeMenu} className="hover:text-[#ff5555]">Food Menu</Link>

              <Link to="/food-rescue" onClick={closeMenu} className="hover:text-[#ff5555]">Food Rescue</Link>

              <Link to="/about" onClick={closeMenu} className="hover:text-[#ff5555]">About</Link>

              <Link to="/blog" onClick={closeMenu} className="hover:text-[#ff5555]">Blog</Link>

              <Link to="/contact" onClick={closeMenu} className="hover:text-[#ff5555]">Contact</Link>

              <Link to="/cart" onClick={closeMenu} className="hover:text-[#ff5555]">Cart ({totalItems})</Link>

              <Link to="/login" onClick={closeMenu} className="hover:text-[#ff5555]">Login</Link>

              <Link to="/get-started" onClick={closeMenu} className="font-semibold text-[#ff5555]">Get Started</Link>

            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
