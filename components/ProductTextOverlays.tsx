"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  scrollYProgress: MotionValue<number>;
  product: Product;
}

export default function ProductTextOverlays({ scrollYProgress, product }: ProductTextOverlaysProps) {
  // Define Scroll Opacities & Translations for each Section
  // Section 1: Intro (0% to 22%)
  const opSec1 = useTransform(scrollYProgress, [0.0, 0.03, 0.15, 0.22], [1, 1, 1, 0]);
  const ySec1 = useTransform(scrollYProgress, [0.0, 0.22], [0, -60]);

  // Section 2: Farm/Fruit (25% to 48%)
  const opSec2 = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [0, 1, 1, 0]);
  const ySec2 = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [60, 0, 0, -60]);

  // Section 3: Vitality/Energy (52% to 74%)
  const opSec3 = useTransform(scrollYProgress, [0.48, 0.54, 0.68, 0.74], [0, 1, 1, 0]);
  const ySec3 = useTransform(scrollYProgress, [0.48, 0.54, 0.68, 0.74], [60, 0, 0, -60]);

  // Section 4: Process/Outro (78% to 98%)
  const opSec4 = useTransform(scrollYProgress, [0.74, 0.8, 0.93, 0.99], [0, 1, 1, 0]);
  const ySec4 = useTransform(scrollYProgress, [0.74, 0.8, 0.93, 0.99], [60, 0, 0, -60]);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative h-full flex items-center">
        
        {/* Section 1: Landing Headline (Centered overlay, large and dramatic) */}
        <motion.div
          style={{ opacity: opSec1, y: ySec1 }}
          className="absolute inset-x-6 md:inset-x-12 flex flex-col items-center justify-center text-center select-none"
        >
          <span className="text-sm font-black uppercase tracking-[0.4em] text-white/50 mb-4 animate-pulse">
            Introducing The Future
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none text-white max-w-4xl drop-shadow-2xl">
            {product.section1.title}
          </h1>
          <p className="text-xl md:text-3xl font-light text-white/80 mt-6 tracking-wide drop-shadow">
            {product.section1.subtitle}
          </p>
        </motion.div>

        {/* Section 2: Exploding Ingredients (Left side overlay) */}
        <motion.div
          style={{ opacity: opSec2, y: ySec2 }}
          className="absolute left-6 md:left-12 max-w-md select-none text-left flex flex-col items-start"
        >
          <div className="w-12 h-1 bg-white/30 rounded-full mb-6" />
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {product.section2.title}
          </h2>
          <p className="text-lg text-white/70 mt-6 leading-relaxed font-light">
            {product.section2.subtitle}
          </p>
        </motion.div>

        {/* Section 3: Vitality Boost (Right side overlay) */}
        <motion.div
          style={{ opacity: opSec3, y: ySec3 }}
          className="absolute right-6 md:right-12 max-w-md select-none text-right flex flex-col items-end ml-auto"
        >
          <div className="w-12 h-1 bg-white/30 rounded-full mb-6" />
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {product.section3.title}
          </h2>
          <p className="text-lg text-white/70 mt-6 leading-relaxed font-light">
            {product.section3.subtitle}
          </p>
        </motion.div>

        {/* Section 4: Purity Pledge (Left side overlay, bold ending) */}
        <motion.div
          style={{ opacity: opSec4, y: ySec4 }}
          className="absolute left-6 md:left-12 max-w-lg select-none text-left flex flex-col items-start"
        >
          <span className="text-xs font-black uppercase tracking-[0.2em] text-white/50 mb-3">
            Pure Liquid Gold
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Made from fruit,
          </h2>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-gradient bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent">
            not concentrate.
          </h2>
          <p className="text-lg text-white/70 mt-6 leading-relaxed font-light">
            No syrups, no added water, and absolutely no synthetic pasteurization. Simply cold-pressed pure sunshine trapped in a sustainable bottle.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
