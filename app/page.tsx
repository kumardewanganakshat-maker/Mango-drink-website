"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingCart, ShieldCheck, Truck, RefreshCw, Zap } from "lucide-react";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);

  const activeProduct = products[currentIndex];

  // Scroll to top when flavor changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
    setQuantity(1);
    setCartSuccess(false);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      setCartSuccess(true);
    }, 1200);
  };

  return (
    <div
      className="min-h-screen relative text-white"
      style={{
        background: activeProduct.gradient,
        transition: "background 1.2s cubic-bezier(0.25, 1, 0.5, 1)",
      }}
    >
      {/* Global Fixed Navbar */}
      <Navbar />

      {/* Global Fixed Flavor Navigators (Floating Arrows) */}
      <div className="fixed inset-y-0 left-4 md:left-8 z-30 flex items-center pointer-events-none">
        <button
          onClick={handlePrev}
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full glassmorphism flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 transform active:scale-90 hover:scale-110 shadow-2xl"
          aria-label="Previous Flavor"
        >
          <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
      <div className="fixed inset-y-0 right-4 md:right-8 z-30 flex items-center pointer-events-none">
        <button
          onClick={handleNext}
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full glassmorphism flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 transform active:scale-90 hover:scale-110 shadow-2xl"
          aria-label="Next Flavor"
        >
          <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Fixed Bottom-Center Flavor Selector Capsule */}
      <div className="fixed bottom-6 inset-x-0 mx-auto w-fit z-30 flex justify-center px-4">
        <div className="glassmorphism rounded-full px-2.5 py-1.5 flex items-center gap-1.5 shadow-2xl border border-white/10 backdrop-blur-2xl">
          {products.map((p, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={p.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative px-4 py-2 text-xs font-bold rounded-full transition-all duration-300 tracking-wide ${
                  isActive ? "text-black" : "text-white/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-white rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Content Transition container */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activeProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full"
        >
          {/* Section A: The Interactive Bottle Scroll Sequence */}
          <ProductBottleScroll product={activeProduct} />

          {/* Section B: Detailed Product Information Cards */}
          <section id="details" className="relative w-full py-24 md:py-32 z-10 px-6 md:px-12 bg-black/40 backdrop-blur-3xl border-t border-white/5">
            <div className="max-w-7xl mx-auto">
              
              {/* Product Stats Grid */}
              <div className="grid grid-cols-3 gap-4 md:gap-8 mb-20">
                {activeProduct.stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="glassmorphism rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-lg"
                  >
                    <span className="text-3xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-white via-white to-white/40 mb-2">
                      {stat.val}
                    </span>
                    <span className="text-xs md:text-sm font-bold tracking-widest text-white/50 uppercase">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Detail Stories */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-6"
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/10 uppercase tracking-widest">
                    <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    Craftsmanship
                  </span>
                  <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                    {activeProduct.detailsSection.title}
                  </h3>
                  <p className="text-lg text-white/70 leading-relaxed font-light">
                    {activeProduct.detailsSection.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-4 pt-4">
                    {activeProduct.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-white/80">
                        <span className="w-2 h-2 rounded-full bg-orange-500 shadow-md shadow-orange-500/50" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative glassmorphism rounded-3xl p-8 md:p-12 overflow-hidden border border-white/5 shadow-2xl flex flex-col justify-between min-h-[350px]"
                >
                  {/* Absolute subtle background element */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl pointer-events-none" />

                  <div className="space-y-6 relative z-10">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-white/40">
                      Transparency & Purity
                    </span>
                    <h4 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                      {activeProduct.freshnessSection.title}
                    </h4>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed font-light">
                      {activeProduct.freshnessSection.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 relative z-10 text-xs text-white/40">
                    <div>
                      <h5 className="font-bold text-white mb-1 uppercase tracking-wider">Toxin Free</h5>
                      <p>No added colors or synthetic compounds.</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-white mb-1 uppercase tracking-wider">HPP Safety</h5>
                      <p>High pressure keeps vitamins intact.</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-white mb-1 uppercase tracking-wider">100% Pure</h5>
                      <p>Cold-pressed extract directly in bottle.</p>
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          </section>

          {/* Section C: Buy Now Checkout Integration */}
          <section id="buy-now" className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-black/60 z-10 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <span className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Ready to Experience?
                </span>
                <h2 className="text-4xl md:text-7xl font-black tracking-tight text-white leading-none">
                  Get Your Cold-Pressed Bottle
                </h2>
                <p className="text-lg text-white/50 max-w-xl mx-auto font-light">
                  Direct from the orchard presses straight to your doorstep. Choose quantity and checkout instantly.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="glassmorphism rounded-3xl p-8 md:p-12 max-w-2xl mx-auto border border-white/10 shadow-2xl flex flex-col md:flex-row gap-8 items-center justify-between"
              >
                <div className="text-left space-y-3">
                  <span className="text-xs font-bold text-white/50 uppercase tracking-widest">
                    {activeProduct.buyNowSection.unit}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black tracking-tighter text-white">
                      {activeProduct.buyNowSection.price}
                    </span>
                    <span className="text-sm font-semibold text-white/60">/ unit</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeProduct.buyNowSection.processingParams.map((param, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-white/10 text-white/80"
                      >
                        {param}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="w-full md:w-auto space-y-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center justify-center gap-4 bg-zinc-900/80 border border-white/5 rounded-2xl p-2 w-fit mx-auto md:ml-auto">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-bold text-lg active:scale-95 transition-all"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-lg font-black">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-bold text-lg active:scale-95 transition-all"
                    >
                      +
                    </button>
                  </div>

                  {/* High Fidelity Checkout Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="glow-effect w-full md:w-56 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-95 transform shadow-lg shadow-orange-500/20 disabled:opacity-50"
                  >
                    {isAdding ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add To Cart</span>
                      </>
                    )}
                  </button>

                  {/* Add To Cart Feedback */}
                  {cartSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-emerald-400 font-bold"
                    >
                      Added {quantity} bottle(s) to cart successfully!
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Guarantees Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-white/5 text-left">
                <div className="flex gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-orange-400 shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white mb-1">Cold Logistics</h5>
                    <p className="text-xs text-white/50">{activeProduct.buyNowSection.deliveryPromise}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-orange-400 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white mb-1">Purity Pledge</h5>
                    <p className="text-xs text-white/50">HPP-sealed for perfect preservation. 0% preservatives.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-orange-400 shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white mb-1">Fresh Guarantee</h5>
                    <p className="text-xs text-white/50">{activeProduct.buyNowSection.returnPolicy}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section D: Next Flavor Large Slanted Button */}
          <section className="relative w-full z-10 overflow-hidden bg-black">
            <button
              onClick={handleNext}
              className="w-full relative py-28 md:py-36 text-center overflow-hidden group transition-all"
            >
              {/* Pre-calculate next flavor parameters */}
              {(() => {
                const nextIdx = (currentIndex + 1) % products.length;
                const nextProduct = products[nextIdx];
                return (
                  <>
                    {/* Sliding color overlay on hover */}
                    <div
                      className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 ease-out"
                      style={{ background: nextProduct.gradient }}
                    />
                    {/* Subtle sliding grid vector */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

                    <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4">
                      <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] text-white/40 group-hover:text-white/60 transition-colors">
                        Ready for more?
                      </span>
                      <h3 className="text-4xl md:text-8xl font-black tracking-tighter leading-none text-white flex flex-wrap items-center justify-center gap-x-4">
                        <span>Taste</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-400 to-amber-300">
                          {nextProduct.name}
                        </span>
                        <ArrowRight className="w-10 h-10 md:w-16 md:h-16 inline-block group-hover:translate-x-4 transition-transform duration-300 text-rose-500" />
                      </h3>
                      <p className="text-sm md:text-lg text-white/40 tracking-wider group-hover:text-white/60 transition-colors font-light">
                        {nextProduct.subName}
                      </p>
                    </div>
                  </>
                );
              })()}
            </button>
          </section>

          {/* Global Dark Footer */}
          <Footer />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
