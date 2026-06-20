"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import ScrollOverlay from "./ScrollOverlay";

interface CanvasScrollerProps {
  images: HTMLImageElement[];
}

export default function CanvasScroller({ images }: CanvasScrollerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // MotionValue that the text overlay spring follows
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 60,
    damping: 22,
    restDelta: 0.0001,
  });

  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number | null = null;

    // ─── Canvas sizing ─────────────────────────────────────────────────────────
    // Use window dimensions — they're always available and reliable,
    // unlike canvas.offsetWidth which can be 0 if layout hasn't settled yet.
    const setupCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = Math.floor(window.innerWidth  * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };

    // ─── Frame rendering ───────────────────────────────────────────────────────
    const drawFrame = (progress: number) => {
      const totalFrames = images.length;
      const idx = Math.min(totalFrames - 1, Math.max(0,
        Math.round(progress * (totalFrames - 1))
      ));
      const img = images[idx];
      if (!img || !img.complete) return;

      const cw = canvas.width;
      const ch = canvas.height;

      // Fallback aspect ratio if naturalWidth/Height aren't ready
      const iw = img.naturalWidth  || cw;
      const ih = img.naturalHeight || ch;
      const imgRatio    = iw / ih;
      const canvasRatio = cw / ch;

      let dw: number, dh: number, dx: number, dy: number;
      if (canvasRatio > imgRatio) {
        // letterbox left/right
        dh = ch; dw = ch * imgRatio;
        dx = (cw - dw) / 2; dy = 0;
      } else {
        // letterbox top/bottom
        dw = cw; dh = cw / imgRatio;
        dx = 0; dy = (ch - dh) / 2;
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    // ─── Scroll progress ───────────────────────────────────────────────────────
    // Compute 0→1 progress from how far the container has been scrolled past.
    const getProgress = (): number => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect          = container.getBoundingClientRect();
      const scrollHeight  = container.offsetHeight - window.innerHeight;
      if (scrollHeight <= 0) return 0;
      const scrolled = Math.max(0, -rect.top);
      return Math.min(1, scrolled / scrollHeight);
    };

    // ─── Scroll handler ────────────────────────────────────────────────────────
    // Canvas draws immediately (no spring lag) for pixel-perfect frame scrubbing.
    // rawProgress drives the text overlay spring separately.
    const handleScroll = () => {
      const p = getProgress();
      rawProgress.set(p);                        // drives text overlay spring

      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => drawFrame(p)); // canvas draws now
    };

    const handleResize = () => {
      setupCanvas();
      drawFrame(getProgress());
    };

    // ─── Initialise ───────────────────────────────────────────────────────────
    setupCanvas();
    drawFrame(0);           // paint first frame immediately
    handleScroll();         // sync if page was already scrolled (e.g. refresh)

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize",  handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize",  handleResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [images, rawProgress]); // rawProgress ref is stable; images changes once on load

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: "500vh" }}
      id="scrollytelling-container"
    >
      {/* ── Sticky viewport-sized stage ──────────────────────────────────── */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#050505]">

        {/* Soft radial glows — sit behind the canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[65vmin] h-[65vmin] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(116,73,218,0.13) 0%, transparent 70%)" }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[28vmin] h-[28vmin] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(136,108,230,0.07) 0%, transparent 70%)" }}
          />
        </div>

        {/* The canvas — fills the full sticky stage */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ willChange: "contents", transform: "translate3d(0,0,0)" }}
        />
      </div>

      {/* Text overlays driven by the smoothed spring value */}
      <ScrollOverlay scrollYProgress={smoothProgress} />
    </div>
  );
}
