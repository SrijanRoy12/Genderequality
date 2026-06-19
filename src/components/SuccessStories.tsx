"use client";

import { motion } from "framer-motion";
import { Sparkles, Trophy } from "lucide-react";
import TestimonialCarousel from "./TestimonialCarousel";

export default function SuccessStories() {
  return (
    <section id="stories" className="py-20 md:py-28 bg-card/25 border-y border-border/40 relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <Trophy className="w-4 h-4 text-primary" />
            <span>Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Voices of Change
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            Dismantling historical barriers unlocks human potential at scale. Read stories from women leaders, community change-makers, and innovators driving the transition.
          </p>
        </div>

        {/* Carousel Slider */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <TestimonialCarousel />
        </motion.div>
      </div>
    </section>
  );
}
