"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: (images: HTMLImageElement[]) => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const totalFrames = 300;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    let calledComplete = false; // guard against double-invocation (React Strict Mode)

    const pad = (num: number) => String(num).padStart(3, "0");

    const handleImageLoad = () => {
      loadedCount++;
      const percent = Math.floor((loadedCount / totalFrames) * 100);
      setProgress(percent);

      if (loadedCount === totalFrames && !calledComplete) {
        calledComplete = true;
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            // Only pass valid HTMLImageElement instances
            onComplete(loadedImages.filter((img) => img instanceof HTMLImageElement));
          }, 800);
        }, 300);
      }
    };

    const handleImageError = (e: string | Event) => {
      console.error("Failed to load image frame", e);
      handleImageLoad(); // count it anyway so we don't stall
    };

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/images/ezgif-frame-${pad(i)}.jpg`;
      img.onload = handleImageLoad;
      img.onerror = handleImageError;
      loadedImages.push(img);
    }

    // Cleanup: if the effect re-runs (Strict Mode), mark old run as complete
    return () => { calledComplete = true; };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] select-none"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 ambient-glow opacity-60 pointer-events-none" />

          {/* Logo container */}
          <div className="relative flex flex-col items-center text-center max-w-xs">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-light tracking-[0.3em] text-iris-50 font-display">
                IRIS
              </h1>
              <p className="text-[10px] uppercase tracking-[0.4em] text-iris-400 mt-2">
                Intelligence System
              </p>
            </motion.div>

            {/* Progress counter */}
            <div className="h-6 overflow-hidden flex justify-center items-center">
              <motion.span
                key={progress}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-xs tracking-widest text-iris-300/80"
              >
                {String(progress).padStart(3, "0")}%
              </motion.span>
            </div>

            {/* Sleek linear progress bar */}
            <div className="w-48 h-[1px] bg-white/10 mt-4 overflow-hidden rounded-full relative">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-iris-700 via-iris-500 to-iris-300"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            
            {/* Status updates */}
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/40 mt-3 font-mono">
              {progress < 100 ? "Initializing core pathways..." : "Neural mesh ready"}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
