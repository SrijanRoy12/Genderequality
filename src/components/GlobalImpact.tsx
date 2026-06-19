"use client";

import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";
import WorldMap from "./WorldMap";

export default function GlobalImpact() {
  return (
    <section id="map" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <Globe className="w-4 h-4 text-primary" />
            <span>Legislative Progress</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Global Impact & Initiatives
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            Interventions take different shapes across borders. Click or hover on the interactive map regions below to explore local policy reforms, healthcare advancements, and economic benefits.
          </p>
        </div>

        {/* Map Platform */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <WorldMap />
        </motion.div>
      </div>
    </section>
  );
}
