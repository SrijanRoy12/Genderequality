"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, TrendingUp, GraduationCap, Heart, Sparkles } from "lucide-react";

interface RegionData {
  id: string;
  name: string;
  initiative: string;
  economic: string;
  education: string;
  healthcare: string;
  color: string;
  coordinates: { x: number; y: number };
}

const regionsData: Record<string, RegionData> = {
  "north-america": {
    id: "north-america",
    name: "North America",
    initiative: "Equal Pay Transparency & STEM Representation Act",
    economic: "+$1.8 Trillion GDP growth potential by 2030",
    education: "95% female representation targets in high-growth STEM programs",
    healthcare: "Universal maternal care funding and expanded parental support",
    color: "from-blue-500 to-cyan-400",
    coordinates: { x: 90, y: 55 },
  },
  "south-america": {
    id: "south-america",
    name: "Latin America & Caribbean",
    initiative: "Mujeres Rurales & Equal Land Ownership Rights",
    economic: "+14% boost in female labor force participation",
    education: "Gender-responsive secondary schooling models in rural communities",
    healthcare: "Mobile obstetric clinics and maternal health networks",
    color: "from-teal-500 to-emerald-400",
    coordinates: { x: 105, y: 155 },
  },
  europe: {
    id: "europe",
    name: "Europe",
    initiative: "Women on Boards Directive (40% Board Room Representation)",
    economic: "+$2.3 Trillion economic gain via gender parity by 2030",
    education: "Parity targets in artificial intelligence research & PhD grants",
    healthcare: "Subsidized early child care systems and complete health equity",
    color: "from-indigo-500 to-blue-400",
    coordinates: { x: 190, y: 45 },
  },
  africa: {
    id: "africa",
    name: "Sub-Saharan Africa",
    initiative: "Digital Literacy & Agritech Micro-Finance for Female Farmers",
    economic: "+$310 Billion value added to agricultural food chains",
    education: "Safe-school transport corridors and secondary school scholarships",
    healthcare: "Maternal mortality reduction clinics and community care networks",
    color: "from-amber-500 to-orange-400",
    coordinates: { x: 200, y: 135 },
  },
  asia: {
    id: "asia",
    name: "Asia-Pacific",
    initiative: "SheTrades Tech Integration & Collateral-Free Credit",
    economic: "+$4.5 Trillion annual GDP increase potential",
    education: "Free coding bootcamps and startup incubators for female entrepreneurs",
    healthcare: "Occupational safety standards and comprehensive welfare protections",
    color: "from-purple-500 to-pink-500",
    coordinates: { x: 285, y: 70 },
  },
  oceania: {
    id: "oceania",
    name: "Oceania",
    initiative: "Pacific Women Empowered Growth and Climate Leadership",
    economic: "+$40 Billion in productivity and community resilience gains",
    education: "Technical and vocational training grants in engineering and trades",
    healthcare: "Remote coastal maternal care clinics and telemedicine network",
    color: "from-sky-500 to-indigo-400",
    coordinates: { x: 315, y: 175 },
  },
};

export default function WorldMap() {
  const [activeRegion, setActiveRegion] = useState<RegionData>(regionsData["europe"]);
  const [hoveredRegion, setHoveredRegion] = useState<RegionData | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent, regionId: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTooltipPos({ x, y });
    setHoveredRegion(regionsData[regionId]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Map Visual */}
      <div className="lg:col-span-7 bg-card rounded-3xl p-6 glass border border-border shadow-xl relative overflow-hidden">
        <div className="absolute top-4 left-6 z-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Interactive Platform</span>
          <h3 className="text-lg font-bold font-display mt-0.5">Explore Regional Progress</h3>
        </div>

        {/* Outer map SVG */}
        <div className="relative mt-8 select-none">
          <svg
            viewBox="0 0 400 240"
            className="w-full h-auto text-map-land drop-shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
          >
            {/* Grid Pattern Background for tech feel */}
            <defs>
              <pattern id="map-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-[0.04] text-foreground" />
              </pattern>
            </defs>
            <rect width="400" height="240" fill="url(#map-grid)" />

            {/* Regional SVG Paths */}
            {/* North America */}
            <motion.path
              d="M 35,25 C 60,15 100,20 120,15 C 130,20 155,30 160,50 C 145,55 125,45 110,60 C 95,75 80,85 75,100 C 65,95 60,80 50,75 C 40,70 30,55 35,25 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "north-america" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "north-america")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["north-america"])}
              animate={activeRegion.id === "north-america" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* South America */}
            <motion.path
              d="M 80,105 C 95,100 110,110 115,120 C 110,140 100,165 95,185 C 90,200 85,215 80,225 C 75,215 70,185 70,165 C 70,145 75,125 80,105 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "south-america" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "south-america")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["south-america"])}
              animate={activeRegion.id === "south-america" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* Europe */}
            <motion.path
              d="M 160,35 C 175,25 210,25 220,35 C 225,45 225,60 215,65 C 200,70 185,60 170,60 C 160,55 155,45 160,35 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "europe" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "europe")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["europe"])}
              animate={activeRegion.id === "europe" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* Africa */}
            <motion.path
              d="M 175,85 C 190,75 220,80 230,95 C 235,105 240,120 235,135 C 225,155 215,175 205,185 C 195,190 190,175 185,160 C 180,145 175,125 170,110 C 168,100 170,90 175,85 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "africa" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "africa")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["africa"])}
              animate={activeRegion.id === "africa" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* Asia */}
            <motion.path
              d="M 225,35 C 255,20 310,25 330,35 C 340,45 340,65 330,85 C 320,105 315,120 320,130 C 310,135 290,120 270,125 C 255,130 240,110 235,95 C 230,80 225,60 225,35 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "asia" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "asia")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["asia"])}
              animate={activeRegion.id === "asia" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* Oceania */}
            <motion.path
              d="M 310,145 C 320,140 330,145 335,150 C 340,160 330,175 320,180 C 305,185 295,175 295,165 C 295,155 300,150 310,145 Z"
              className={`cursor-pointer transition-all duration-300 ${
                activeRegion.id === "oceania" ? "fill-primary/20 stroke-primary stroke-[1.5]" : "fill-map-land hover:fill-map-land-hover stroke-border hover:stroke-primary"
              }`}
              onMouseMove={(e) => handleMouseMove(e, "oceania")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(regionsData["oceania"])}
              animate={activeRegion.id === "oceania" ? { fillOpacity: 0.9 } : { fillOpacity: 0.7 }}
            />

            {/* Interactive Pulse Pins */}
            {Object.values(regionsData).map((region) => (
              <g key={`pin-${region.id}`} className="cursor-pointer" onClick={() => setActiveRegion(region)}>
                {/* Outer Ring */}
                <circle
                  cx={region.coordinates.x}
                  cy={region.coordinates.y}
                  r="6"
                  className="fill-primary/30 stroke-none animate-ping"
                />
                {/* Solid center dot */}
                <circle
                  cx={region.coordinates.x}
                  cy={region.coordinates.y}
                  r="3.5"
                  className={`transition-colors duration-300 stroke-white stroke-[0.75] ${
                    activeRegion.id === region.id ? "fill-accent" : "fill-primary"
                  }`}
                />
              </g>
            ))}
          </svg>

          {/* Floating Tooltip inside SVG container */}
          <AnimatePresence>
            {hoveredRegion && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="absolute pointer-events-none bg-slate-900/90 text-white rounded-lg py-1.5 px-3 text-xs font-semibold shadow-lg backdrop-blur-sm border border-slate-700 z-30"
                style={{
                  left: tooltipPos.x + 15,
                  top: tooltipPos.y - 15,
                }}
              >
                {hoveredRegion.name}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-[11px] text-muted-foreground border-t border-border pt-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-map-land border border-border" />
            <span>Not Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary/20 border border-primary" />
            <span>Selected Region</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Key Initiatives</span>
          </div>
        </div>
      </div>

      {/* Dynamic Info Cards Panel */}
      <div className="lg:col-span-5 h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col justify-between bg-card rounded-3xl p-6 glass-premium border border-border shadow-xl relative overflow-hidden"
          >
            {/* Color Accent glow in corner */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${activeRegion.color} opacity-10 rounded-full blur-2xl pointer-events-none`} />

            <div>
              {/* Region Label */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${activeRegion.color}`} />
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Focus Area</span>
              </div>
              <h3 className="text-2xl font-bold font-display tracking-tight text-foreground mb-4">{activeRegion.name}</h3>

              <div className="space-y-4">
                {/* Initiative */}
                <div className="flex gap-3">
                  <div className="mt-1 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Key Initiative</h4>
                    <p className="text-sm font-medium text-foreground mt-0.5">{activeRegion.initiative}</p>
                  </div>
                </div>

                {/* Economic Benefit */}
                <div className="flex gap-3 border-t border-border/60 pt-3">
                  <div className="mt-1 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Economic Parity Benefits</h4>
                    <p className="text-sm font-medium text-foreground mt-0.5">{activeRegion.economic}</p>
                  </div>
                </div>

                {/* Education */}
                <div className="flex gap-3 border-t border-border/60 pt-3">
                  <div className="mt-1 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Education & Literacy Access</h4>
                    <p className="text-sm text-foreground mt-0.5">{activeRegion.education}</p>
                  </div>
                </div>

                {/* Healthcare */}
                <div className="flex gap-3 border-t border-border/60 pt-3">
                  <div className="mt-1 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/10 text-rose-500">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Healthcare & Safety Advancements</h4>
                    <p className="text-sm text-foreground mt-0.5">{activeRegion.healthcare}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="mt-8 border-t border-border pt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Learn more about this region</span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`py-2 px-4 rounded-xl text-xs font-bold bg-gradient-to-r ${activeRegion.color} text-white flex items-center gap-1 cursor-pointer shadow-sm hover:shadow-md`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                View Regional Report
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
