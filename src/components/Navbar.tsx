"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Innovation", href: "#innovation" },
    { label: "Research", href: "#research" },
    { label: "Technology", href: "#technology" },
    { label: "Architecture", href: "#architecture" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-[#050505]/60 backdrop-blur-lg border-b border-white/5"
            : "py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="text-lg md:text-xl font-light tracking-[0.25em] text-white hover:opacity-80 transition-opacity font-display"
          >
            IRIS
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[11px] uppercase tracking-[0.18em] text-white/60 hover:text-white transition-colors duration-300 py-1 group"
              >
                {link.label}
                {/* Micro-interaction underline */}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-iris-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA / Right Column */}
          <div className="hidden lg:flex items-center">
            <a
              href="#launch"
              className="relative inline-flex items-center justify-center px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-white border border-iris-500/30 rounded-full hover:border-iris-400 bg-iris-950/20 backdrop-blur-sm overflow-hidden group transition-all duration-300"
            >
              {/* Soft purple hover glow */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-iris-800/40 to-iris-600/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <span className="relative z-10 font-medium">Launch IRIS</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white/80 hover:text-white transition-colors p-1"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[52px] left-0 w-full z-30 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 lg:hidden overflow-hidden"
          >
            <nav className="flex flex-col py-6 px-6 space-y-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-[0.15em] text-white/70 hover:text-white py-1 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-4 border-t border-white/5"
              >
                <a
                  href="#launch"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center block px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] text-white border border-iris-500/30 rounded-full bg-iris-950/20 backdrop-blur-sm"
                >
                  Launch IRIS
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
