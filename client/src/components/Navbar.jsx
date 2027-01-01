import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  ArrowUpRight,
  ShoppingCart,
  Package,
  Menu,
  X,
  User,
} from "lucide-react";

import { useCart } from "../context/CartContext";

const Navbar = ({ overlay = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) return null;

  const closeMenu = () => setMenuOpen(false);

  // NAVIGATION LINKS

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Food Menu", path: "/food-menu" },
    { name: "Food Rescue", path: "/food-rescue" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
    { name: "My Orders", path: "/my-orders", icon: Package },
  ];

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

          @keyframes mobileMenuEnter {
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

          .mobile-menu-animation {
            animation: mobileMenuEnter 0.3s ease-out both;
          }

          .premium-link {
            position: relative;
            transition: color 0.3s ease;
            white-space: nowrap;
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

          .premium-link:hover::after,
          .premium-link.active-link::after {
            width: 100%;
          }

          .active-link {
            color: #ff5555;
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

          @media (prefers-reduced-motion: reduce) {
            .navbar-animation,
            .mobile-menu-animation {
              animation: none;
            }
          }
        `}
      </style>

      <nav
        className={`${
          overlay
            ? "fixed inset-x-0 top-5 mx-auto w-[calc(100%-2rem)] max-w-7xl rounded-full border border-white/15 bg-[#100e11]/70 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "sticky top-0 w-full border-b border-[#493039] bg-[#100e11]/95 backdrop-blur-xl"
        } z-50 navbar-animation`}
      >

        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3 py-3.5 sm:gap-4 sm:px-5 md:px-7 ${
            overlay ? "" : "max-w-7xl"
          }`}
        >

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-1 sm:gap-2"
          >

            <span className="text-xl sm:text-2xl">🍴</span>

            <h1 className="whitespace-nowrap text-base font-bold text-white sm:text-xl">

              Food
              <span className="text-[#ff5555]">
                Sphere
              </span>

            </h1>

          </Link>

          {/* DESKTOP MENU */}

          <div className="hidden items-center gap-3 text-sm text-white min-[1440px]:flex">

            {navLinks.map((item) => {

              const Icon = item.icon;

              return (

                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `premium-link flex items-center gap-1.5 hover:text-[#ff5555] ${
                      isActive ? "active-link" : ""
                    }`
                  }
                >

                  {Icon && <Icon size={16} />}

                  {item.name}

                </NavLink>

              );
            })}

          </div>

          {/* RIGHT BUTTONS */}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

            {/* SHOPPING CART */}

            <Link
              to="/cart"
              onClick={closeMenu}
              aria-label={`Shopping cart, ${totalItems} items`}
              className="group relative flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 text-white shadow-inner shadow-white/5 transition duration-300 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-500/10 hover:text-red-200 sm:h-11 sm:px-3.5"
            >

              <ShoppingCart
                size={17}
                strokeWidth={2.2}
                className="transition-transform group-hover:-rotate-6"
              />

              <span className="hidden text-xs font-bold tracking-wide sm:block">
                Cart
              </span>

              {totalItems > 0 && (

                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#171116] bg-[#ff5555] px-1 text-[10px] font-black text-white shadow-lg shadow-red-900/40">

                  {totalItems}

                </span>

              )}

            </Link>

            {/* =================================
                NEW PROFILE BUTTON
            ================================= */}

            <NavLink
              to="/profile"
              onClick={closeMenu}
              title="My Profile"
              aria-label="My Profile"
              className={({ isActive }) =>
                `group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-500/15 hover:text-red-400 sm:h-11 sm:w-11 ${
                  isActive
                    ? "border-red-500 bg-red-500/20 text-red-400 shadow-lg shadow-red-900/30"
                    : "border-white/15 bg-white/[0.06] text-white"
                }`
              }
            >

              <User
                size={20}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:scale-110"
              />

            </NavLink>

            {/* LOGIN BUTTON */}

            <Link
              to="/login"
              onClick={closeMenu}
              className="hidden whitespace-nowrap rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-bold tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 sm:block"
            >

              Login

            </Link>

            {/* GET STARTED BUTTON */}

            <Link
              to="/get-started"
              onClick={closeMenu}
              className="premium-button group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#ff5964] via-[#ed3345] to-[#b7192a] px-4 py-2.5 text-xs font-black tracking-wide text-white shadow-lg shadow-red-950/50 md:flex"
            >

              Get Started

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />

            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-full p-1.5 text-white transition hover:bg-white/10 min-[1440px]:hidden sm:p-2"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >

              {menuOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}

            </button>

          </div>

        </div>

        {/* MOBILE MENU */}

        {menuOpen && (

          <div
            id="mobile-navigation"
            className={`${
              overlay
                ? "rounded-b-[2rem] border-t border-white/10 bg-[#171116]/95"
                : "border-t border-white/10 bg-[#171116]"
            } mobile-menu-animation max-h-[75vh] overflow-y-auto px-6 py-5 min-[1440px]:hidden`}
          >

            <div className="flex flex-col gap-3 text-sm text-white">

              {navLinks.map((item) => {

                const Icon = item.icon;

                return (

                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-500/10 hover:text-[#ff5555] ${
                        isActive
                          ? "bg-red-500/10 font-semibold text-[#ff5555]"
                          : "text-white"
                      }`
                    }
                  >

                    {Icon && <Icon size={18} />}

                    {item.name}

                  </NavLink>

                );
              })}

              {/* MOBILE CART */}

              <Link
                to="/cart"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-red-500/10 hover:text-[#ff5555]"
              >

                <ShoppingCart size={18} />

                Cart ({totalItems})

              </Link>

              {/* =================================
                  MOBILE PROFILE LINK
              ================================= */}

              <NavLink
                to="/profile"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-500/10 hover:text-[#ff5555] ${
                    isActive
                      ? "bg-red-500/10 font-semibold text-[#ff5555]"
                      : "text-white"
                  }`
                }
              >

                <User size={18} />

                My Profile

              </NavLink>

              {/* MOBILE LOGIN */}

              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 hover:bg-red-500/10 hover:text-[#ff5555]"
              >

                Login

              </Link>

              {/* MOBILE GET STARTED */}

              <Link
                to="/get-started"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5964] to-[#b7192a] px-5 py-3 font-bold text-white"
              >

                Get Started

                <ArrowUpRight size={18} />

              </Link>

            </div>

          </div>

        )}

      </nav>

    </>
  );
};

export default Navbar;
