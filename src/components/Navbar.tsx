"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Pillars", href: "#pillars" },
  { label: "Impact", href: "#impact" },
  { label: "Global Map", href: "#map" },
  { label: "Stories", href: "#stories" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "py-3 glass-premium shadow-md" : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-black text-sm shadow-md group-hover:rotate-6 transition-transform">
              P
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-foreground">
              The Path to <span className="text-primary">Parity</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#cta"
              className="py-2.5 px-5 rounded-full bg-primary hover:bg-primary/95 text-white font-semibold text-xs tracking-wide shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Join The Movement
            </motion.a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground cursor-pointer bg-card/45"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-30 glass-premium border-b border-border p-6 md:hidden shadow-lg flex flex-col gap-4"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="py-2.5 px-4 rounded-xl hover:bg-primary/5 text-sm font-medium text-foreground/80 hover:text-primary transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="h-px bg-border my-2" />
            <motion.a
              whileTap={{ scale: 0.98 }}
              href="#cta"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 rounded-full bg-primary text-center text-white font-semibold text-sm cursor-pointer shadow-md"
            >
              Join The Movement
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
