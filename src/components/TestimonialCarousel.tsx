"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  category: string;
  organization: string;
  imageColor: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Empowering female-led startups isn't just about equity—it's about unlocking a massive, untapped reservoir of global innovation and creativity.",
    author: "Elena Rostova",
    role: "Founding Partner",
    organization: "Aegis Tech Ventures",
    category: "Entrepreneur",
    imageColor: "from-blue-500 to-indigo-600",
    initials: "ER",
  },
  {
    quote: "When we legislated pay transparency, it ceased to be a corporate negotiation tactic. Equality is now a standard, non-negotiable baseline.",
    author: "Dr. Aisha Adebayo",
    role: "Director of Legal Policy",
    organization: "Global Rights Coalition",
    category: "Leader",
    imageColor: "from-teal-400 to-emerald-500",
    initials: "AA",
  },
  {
    quote: "By redesigning caregiving support and parental leave policies, we proved that balanced responsibilities drive better retention and workplace satisfaction.",
    author: "Marc Dupont",
    role: "VP of People Operations",
    organization: "Vanguard Global",
    category: "Change-maker",
    imageColor: "from-purple-500 to-pink-600",
    initials: "MD",
  },
  {
    quote: "Expanding digital commerce tools to female agricultural collectives stabilized regional trade networks and boosted yields by over thirty percent.",
    author: "Sarah Kweli",
    role: "Agribusiness Innovator",
    organization: "Kilimo Hub Africa",
    category: "Innovator",
    imageColor: "from-amber-400 to-orange-500",
    initials: "SK",
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovering, setIsHovering] = useState(false);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Autoplay functionality
  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, isHovering]);

  const activeTestimonial = testimonials[current];

  return (
    <div
      className="relative max-w-4xl mx-auto"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      {/* Main Carousel Card Container */}
      <div className="min-h-[320px] bg-card rounded-3xl p-8 md:p-12 glass-premium border border-border shadow-xl relative overflow-hidden flex flex-col justify-between">
        {/* Quote Accent Icon */}
        <div className="absolute top-6 right-8 text-primary/10 dark:text-primary/5">
          <Quote className="w-20 h-20 rotate-180" />
        </div>

        {/* Content Slides */}
        <div className="relative flex-grow flex items-center overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              {/* Category Tag */}
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6">
                {activeTestimonial.category}
              </span>

              {/* Quote text */}
              <blockquote className="text-lg md:text-xl font-medium leading-relaxed text-foreground tracking-tight max-w-3xl">
                "{activeTestimonial.quote}"
              </blockquote>

              {/* Author details */}
              <div className="flex items-center gap-4 mt-8">
                {/* Visual Avatar */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${activeTestimonial.imageColor} text-white flex items-center justify-center font-bold tracking-wider text-sm shadow-md`}>
                  {activeTestimonial.initials}
                </div>
                <div>
                  <cite className="not-italic text-sm font-bold text-foreground block">
                    {activeTestimonial.author}
                  </cite>
                  <span className="text-xs text-muted-foreground">
                    {activeTestimonial.role}, <span className="font-semibold text-primary/80">{activeTestimonial.organization}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls Panel */}
        <div className="flex justify-between items-center mt-8 border-t border-border/60 pt-6">
          {/* Indicator dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > current ? 1 : -1);
                  setCurrent(idx);
                }}
                className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                  idx === current ? "w-6 bg-primary" : "w-2 bg-muted/30 hover:bg-muted/65"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Nav buttons */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer bg-card/50"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer bg-card/50"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
