import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#26090e] via-[#4b0b13] to-[#a51d25] text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-8 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-5">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-[#c72c32] flex items-center justify-center rounded-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.8"
                  className="w-6 h-6"
                >
                  <path d="M7 3v7M5 3v4M9 3v4M7 10v11" />
                  <path d="M16 3c-2 3-2 7 0 9v9M16 3v9M16 3c2 3 2 7 0 9" />
                </svg>
              </div>

              <h2 className="text-xl font-bold tracking-tight">
                Platewell
              </h2>
            </div>

            <p className="text-[11px] leading-[1.5] text-white/75 max-w-[320px]">
              Online Food Management System connecting diners, hotel kitchens,
              and administrators with Food Rescue and Allergy Alert.
            </p>
          </div>

          {/* PAGES */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-wide mb-3 text-white/80">
              PAGES
            </h3>

            <ul className="space-y-2 text-[11px] text-white/80">
              <li>
                <a href="#" className="hover:text-white">Home</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">About</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Contact</a>
              </li>
            </ul>
          </div>

          {/* MODULES */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-wide mb-3 text-white/80">
              MODULES
            </h3>

            <ul className="space-y-2 text-[11px] text-white/80">
              <li>Food Rescue Program</li>
              <li>Allergy Alert Safety</li>
              <li>User, Vendor &amp; Admin</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-wide mb-3 text-white/80">
              CONTACT
            </h3>

            <ul className="space-y-2 text-[11px] text-white/80">
              <li>support@platewell.org</li>
              <li>vendor@platewell.org</li>
              <li>+1 (415) 555-0184 · San Francisco, CA</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM LINE */}
        <div className="border-t border-white/20 mt-8 pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-[11px] text-white/75">
            Platewell Online Food Management System
          </p>

          <p className="text-[10px] tracking-wider text-white/75 font-mono">
            REACT.JS&nbsp; • &nbsp;TAILWIND CSS
          </p>
        </div>
      </div>
    </footer>
  );
}