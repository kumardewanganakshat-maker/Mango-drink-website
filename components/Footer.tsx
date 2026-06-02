"use client";

import React, { useState } from "react";
import { Mail, ArrowRight, Instagram, Twitter, MessageSquare } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-zinc-950 border-t border-white/5 pt-20 pb-12 overflow-hidden text-zinc-400">
      {/* Absolute Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-white/5">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-500 to-rose-500 shadow-md shadow-orange-500/10">
                <svg
                  className="w-4 h-4 text-white"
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
              <span className="text-lg font-black tracking-tight text-gradient bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                NANO BANANA
              </span>
            </a>
            <p className="text-sm leading-relaxed text-zinc-500 max-w-sm">
              Pressing the future of freshness, one premium bottle at a time. No heating, no compromises, just absolute purity.
            </p>
            <div className="flex items-center gap-4 text-zinc-500">
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cream Mango
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Dutch Chocolate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ruby Pomegranate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Curated Bundles
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ Directory
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Return Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
              Newsletter Signup
            </h4>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Get notified of fresh batches, secret drops, and seasonal juices.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="p-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 active:scale-95 transition-all"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-500 font-medium animate-pulse">
                Welcome to the future of freshness! Subscribed successfully.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 text-xs text-zinc-600">
          <p>&copy; {new Date().getFullYear()} Nano Banana Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
