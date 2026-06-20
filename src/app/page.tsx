"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import CanvasScroller from "@/components/CanvasScroller";

// Ambient particles background component for premium visual depth
function AmbientParticles() {
  const [particles, setParticles] = useState<{ id: number; size: number; x: number; y: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate particles client-side to prevent hydration mismatch
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 20 + 20,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-iris-400/10"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -120, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Mouse glow follower for desktop cursor parallax effect
function MouseGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-30 w-[450px] h-[450px] rounded-full bg-iris-600/5 blur-[100px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out hidden md:block"
      style={{
        left: mousePosition.x,
        top: mousePosition.y,
        willChange: "left, top",
      }}
    />
  );
}

export default function Home() {
  const [preloadedImages, setPreloadedImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // useCallback prevents a new function reference on every render,
  // which would re-trigger the Preloader's useEffect in Strict Mode.
  const handlePreloadComplete = useCallback((images: HTMLImageElement[]) => {
    // Guard: only accept valid HTMLImageElement instances
    const valid = images.filter((img) => img instanceof HTMLImageElement);
    setPreloadedImages(valid);
    setIsLoading(false);
  }, []);

  return (
    <main className="relative bg-[#050505] min-h-screen text-white select-none overflow-x-hidden">
      {/* 1. Loader screen (blocks content until images are pre-cached) */}
      <Preloader onComplete={handlePreloadComplete} />

      {/* 2. Main Site Content (Revealed after preloader finishes) */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col relative"
          >
            {/* Interactive Mouse Glow & Ambient Particles */}
            <MouseGlow />
            <AmbientParticles />

            {/* Apple-inspired Sticky Navbar */}
            <Navbar />

            {/* Core Interaction Scrollytelling Section */}
            <section className="relative w-full z-10" id="overview">
              <CanvasScroller images={preloadedImages} />
            </section>

            {/* Extra Luxury Footer & Outro Section */}
            <footer className="relative bg-[#09090B] border-t border-white/5 py-12 px-6 md:px-12 z-20 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(116,73,218,0.04)_0%,transparent_60%)] pointer-events-none" />
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative">
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <span className="text-sm font-light tracking-[0.3em] font-display">IRIS</span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono mt-1.5">
                    Intelligence, Engineered.
                  </span>
                </div>
                <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest text-white/50 font-mono">
                  <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
                  <span className="text-white/20">|</span>
                  <span>&copy; {new Date().getFullYear()} IRIS Labs</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
