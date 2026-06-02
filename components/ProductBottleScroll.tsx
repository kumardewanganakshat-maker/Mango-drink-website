"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
  product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const currentFrameRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate image path dynamically based on folder structure
  const getImagePath = (folderPath: string, frameIndex: number) => {
    const paddedIndex = String(frameIndex).padStart(3, "0");
    if (folderPath.includes("mango")) {
      return `${folderPath}/ezgif-frame-${paddedIndex}.jpg`;
    }
    // Fallback standard structure
    return `${folderPath}/${frameIndex}.webp`;
  };

  // Get frame count dynamically
  const getMaxFrames = (folderPath: string) => {
    return folderPath.includes("mango") ? 192 : 120;
  };

  // Preload Images on Product Change
  useEffect(() => {
    const maxFrames = getMaxFrames(product.folderPath);
    const folder = product.folderPath;
    setImagesLoaded(false);
    setLoadProgress(0);

    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Clear previous refs
    imagesRef.current = [];

    const handleImageLoad = () => {
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / maxFrames) * 100));

      if (loadedCount === maxFrames) {
        imagesRef.current = loadedImages;
        setImagesLoaded(true);
        // Draw the first frame immediately once loaded
        requestAnimationFrame(() => drawFrame(0));
      }
    };

    const handleImageError = (e: ErrorEvent) => {
      console.warn("Failed to load image in sequence:", e);
      // Still count it to prevent blocking UI
      handleImageLoad();
    };

    for (let i = 1; i <= maxFrames; i++) {
      const img = new Image();
      img.src = getImagePath(folder, i);
      img.onload = handleImageLoad;
      img.onerror = handleImageError as any;
      loadedImages.push(img);
    }

    return () => {
      // Clean up loaders
      loadedImages.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [product]);

  // Canvas Frame Drawing
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete) return;

    // Clear previous canvas rendering
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Aspect contain calculation
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image aspect ratio, fit height
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      // Canvas is taller than image aspect ratio, fit width
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    currentFrameRef.current = frameIndex;
  };

  // High DPI Canvas Scaling & Redraw
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    drawFrame(currentFrameRef.current);
  };

  // Resize Listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [imagesLoaded]);

  // Handle Scroll Progress Events
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded) return;

    const maxFrames = getMaxFrames(product.folderPath);
    // Map latest (0 to 1) to frame index (0 to maxFrames - 1)
    const rawFrame = Math.floor(latest * (maxFrames - 1));
    const targetFrame = Math.max(0, Math.min(maxFrames - 1, rawFrame));

    if (targetFrame !== currentFrameRef.current) {
      requestAnimationFrame(() => drawFrame(targetFrame));
    }
  });

  return (
    <div ref={containerRef} className="relative w-full h-[500vh]">
      {/* Sticky Frame Window */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center z-20">
        
        {/* Preloader overlay (Awwwards design) */}
        {!imagesLoaded && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-40">
            <div className="w-16 h-16 rounded-full border-4 border-white/5 border-t-orange-500 animate-spin" />
            <div className="text-sm font-bold tracking-widest text-white/70 uppercase">
              Chilling Fresh Ingredients... {loadProgress}%
            </div>
          </div>
        )}

        {/* Dynamic Theme Color Glow Behind the Bottle */}
        <div 
          className="absolute w-[50vh] h-[50vh] rounded-full filter blur-[120px] opacity-35 mix-blend-screen transition-colors duration-1000 ease-out pointer-events-none"
          style={{ backgroundColor: product.themeColor }}
        />

        {/* High Performance Canvas for Sequence Rendering */}
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-5xl max-h-[85vh] object-contain transition-transform duration-300 z-10"
        />

        {/* Synchronous Scrolling Text Overlays */}
        <ProductTextOverlays scrollYProgress={scrollYProgress} product={product} />

        {/* Instruction overlay at starting page */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-xs font-semibold tracking-wider animate-bounce pointer-events-none z-30">
          <span>Scroll Down to Discover Purity</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
