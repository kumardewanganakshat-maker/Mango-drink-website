"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToBuy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById("buy-now");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 ${
        isScrolled
          ? "bg-black/35 backdrop-blur-2xl border-b border-white/5 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Branding Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
            {/* Custom SVG Lightning/Banana Icon */}
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              />
            </svg>
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-gradient bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
            NANO BANANA
          </span>
        </a>

        {/* Desktop Navigation Link Placeholders (Premium Aesthetics) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#" className="hover:text-white transition-colors duration-200">
            Home
          </a>
          <a href="#details" className="hover:text-white transition-colors duration-200">
            Orchard
          </a>
          <a href="#freshness" className="hover:text-white transition-colors duration-200">
            Process
          </a>
          <a href="#buy-now" className="hover:text-white transition-colors duration-200">
            Shop
          </a>
        </nav>

        {/* Glow CTA Action Button */}
        <button
          onClick={handleScrollToBuy}
          className="glow-effect flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-white text-black hover:bg-orange-500 hover:text-white transition-all duration-300 transform active:scale-95 shadow-xl shadow-black/10 border border-white/10"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Order Now</span>
        </button>
      </div>
    </header>
  );
}
