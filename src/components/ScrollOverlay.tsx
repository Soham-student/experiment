"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { Cpu, Layers, Disc, Settings, Activity } from "lucide-react";

interface ScrollOverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function ScrollOverlay({ scrollYProgress }: ScrollOverlayProps) {
  // Transform scroll progress to opacity and translateY values for each section
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12, 0.15], [1, 0.5, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -30]);

  const innovationOpacity = useTransform(scrollYProgress, [0.15, 0.22, 0.35, 0.40], [0, 1, 1, 0]);
  const innovationY = useTransform(scrollYProgress, [0.15, 0.22, 0.35, 0.40], [30, 0, 0, -30]);

  const researchOpacity = useTransform(scrollYProgress, [0.40, 0.47, 0.60, 0.65], [0, 1, 1, 0]);
  const researchY = useTransform(scrollYProgress, [0.40, 0.47, 0.60, 0.65], [30, 0, 0, -30]);

  const techOpacity = useTransform(scrollYProgress, [0.65, 0.72, 0.82, 0.87], [0, 1, 1, 0]);
  const techY = useTransform(scrollYProgress, [0.65, 0.72, 0.82, 0.87], [30, 0, 0, -30]);

  const reassemblyOpacity = useTransform(scrollYProgress, [0.87, 0.93, 1.0], [0, 1, 1]);
  const reassemblyY = useTransform(scrollYProgress, [0.87, 0.93, 1.0], [30, 0, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none">
      {/* Sticky viewport content container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden px-6 md:px-12 lg:px-24">

        {/* 1. HERO SECTION (0% - 15%) */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto"
        >
          <div className="max-w-3xl px-4 mt-[-5vh]">
            <motion.h1 
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "-0.02em", opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="text-6xl sm:text-8xl md:text-9xl font-light text-white tracking-tight font-display mb-4 bg-gradient-to-b from-white via-white to-iris-300 bg-clip-text text-transparent"
            >
              IRIS
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-xl md:text-2xl font-light text-iris-200 tracking-wide mb-6"
            >
              Intelligence, Engineered Beautifully.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xs sm:text-sm md:text-base max-w-xl mx-auto text-white/75 leading-relaxed mb-8"
            >
              Advancing innovation through research, intelligent systems, and beautifully engineered experiences.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#innovation"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#050505] rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-iris-100 shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all duration-300"
              >
                Explore IRIS
              </a>
              <a
                href="#research"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 border border-white/10 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-white/10 text-white/90 backdrop-blur-sm transition-all duration-300"
              >
                Research Platform
              </a>
            </motion.div>
          </div>
          
          {/* Scroll Down Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 flex flex-col items-center gap-2"
          >
            <span className="text-[9px] uppercase tracking-[0.3em] font-mono">Scroll to explore</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
          </motion.div>
        </motion.div>

        {/* 2. INNOVATION SECTION (15% - 40%) */}
        <motion.div
          style={{ opacity: innovationOpacity, y: innovationY }}
          className="absolute inset-0 flex items-center justify-start pointer-events-auto"
        >
          <div className="max-w-md lg:max-w-xl">
            <div className="flex items-center gap-2 text-iris-400 mb-3">
              <Layers size={14} className="animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Precision Disassembly</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight font-display mb-4">
              Innovation Starts Within.
            </h2>
            <p className="text-sm md:text-base text-white/65 leading-relaxed mb-6">
              Every layer represents a fundamental pillar of the IRIS platform—from intelligent reasoning and research to scalable architecture and human-centered design.
            </p>
            
            {/* Layer labels list */}
            <div className="space-y-2">
              {[
                { name: "Neural Processing Layer", spec: "Active core network" },
                { name: "Inference Engine", spec: "Real-time query resolution" },
                { name: "Memory & Context Fabric", spec: "State preservation mesh" },
                { name: "Precision Metal Framework", spec: "Structural architecture" }
              ].map((item, idx) => (
                <div 
                  key={item.name}
                  className="glass-card flex items-center justify-between px-4 py-2.5 rounded-lg border-white/5 hover:border-iris-500/20 transition-all duration-300"
                >
                  <span className="text-xs text-white/80 font-medium">{item.name}</span>
                  <span className="text-[9px] font-mono text-iris-300 uppercase tracking-wider">{item.spec}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 3. RESEARCH SECTION (40% - 65%) */}
        <motion.div
          style={{ opacity: researchOpacity, y: researchY }}
          className="absolute inset-0 flex items-center justify-end pointer-events-auto"
        >
          <div className="max-w-md lg:max-w-xl text-right flex flex-col items-end">
            <div className="flex items-center gap-2 text-iris-400 mb-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scientific Discovery</span>
              <Disc size={14} className="animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight font-display mb-4">
              Built on Research.<br />Driven by Discovery.
            </h2>
            <p className="text-sm md:text-base text-white/65 leading-relaxed mb-6">
              Every innovation begins with deep research, continuous experimentation, and a commitment to solving complex problems through intelligent systems.
            </p>

            {/* Glowing badges grid */}
            <div className="flex flex-wrap justify-end gap-2 max-w-md">
              {[
                "Advanced AI",
                "Knowledge Systems",
                "Intelligent Automation",
                "Scalable Research",
                "Real-Time Analytics"
              ].map((badge) => (
                <span 
                  key={badge} 
                  className="px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 hover:border-iris-500/30 text-iris-200/90 font-mono transition-colors"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4. TECHNOLOGY SECTION (65% - 85%) */}
        <motion.div
          style={{ opacity: techOpacity, y: techY }}
          className="absolute inset-0 flex items-center justify-start pointer-events-auto"
        >
          <div className="max-w-xl lg:max-w-2xl w-full">
            <div className="flex items-center gap-2 text-iris-400 mb-3">
              <Cpu size={14} />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Internal Core Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight font-display mb-4">
              Engineering Intelligence.
            </h2>
            <p className="text-sm md:text-base text-white/65 leading-relaxed mb-6">
              A modular intelligence platform combining reasoning, orchestration, memory, perception, and contextual understanding into one seamless ecosystem.
            </p>

            {/* Premium technical specification sheet */}
            <div className="glass-card p-5 rounded-xl border-white/5 text-left font-mono text-xs text-white/70 max-w-lg">
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <Activity size={12} className="text-iris-400" /> SYSTEM DIAGNOSTICS
                </span>
                <span className="text-emerald-400 uppercase tracking-widest text-[9px]">[ ONLINE ]</span>
              </div>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px]">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40">AI Core:</span>
                  <span>v4.12.0</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40">Inference:</span>
                  <span>1.2ms latency</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40">Context Window:</span>
                  <span>2M Tokens</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40">Knowledge Graph:</span>
                  <span>10B Entities</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1 col-span-2">
                  <span className="text-white/40">Optical Rings:</span>
                  <span className="text-iris-300">Synchronized (60 Hz)</span>
                </div>
              </div>
              <p className="mt-3 text-[9px] leading-relaxed text-white/40 uppercase tracking-wider">
                Precision Metal Framework aligns every layer perfectly to preserve silhouette structural integrity.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 5. REASSEMBLY SECTION (85% - 100%) */}
        <motion.div
          style={{ opacity: reassemblyOpacity, y: reassemblyY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto"
        >
          <div className="max-w-2xl px-4 mt-[-5vh]">
            <div className="flex justify-center items-center gap-2 text-iris-400 mb-3">
              <Settings size={14} className="animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Lock Reassembled</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-light text-white tracking-tight font-display mb-4 bg-gradient-to-b from-white via-white to-iris-300 bg-clip-text text-transparent">
              One Intelligent Future.
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-light text-iris-100/80 mb-8 max-w-lg mx-auto">
              Designed for innovation. Engineered through research.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#launch"
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-iris-700 to-iris-500 text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(116,73,218,0.3)]"
              >
                Launch IRIS
              </a>
              <a
                href="#technology"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 border border-white/10 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-white/10 text-white/90 backdrop-blur-sm transition-all duration-300"
              >
                Explore Technology
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
