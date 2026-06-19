"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

interface InfographicCardProps {
  title: string;
  statValue: number;
  statPrefix?: string;
  statSuffix?: string;
  description: string;
  icon: LucideIcon;
  progressValue: number; // For the visual progress bar (0-100)
  progressLabel: string;
  comparisonLabel: string;
  comparisonParity: number; // Full parity reference
  chartType?: "bar" | "ring" | "line";
  themeColor: "blue" | "teal" | "indigo" | "rose" | "purple" | "amber";
}

export default function InfographicCard({
  title,
  statValue,
  statPrefix = "",
  statSuffix = "",
  description,
  icon: Icon,
  progressValue,
  progressLabel,
  comparisonLabel,
  comparisonParity,
  chartType = "bar",
  themeColor,
}: InfographicCardProps) {
  
  const colorMap = {
    blue: {
      accent: "text-blue-500 bg-blue-500/10",
      progress: "bg-blue-500",
      border: "hover:border-blue-500/50",
      glow: "--glow-color: rgba(59, 130, 246, 0.15)",
    },
    teal: {
      accent: "text-teal-500 bg-teal-500/10",
      progress: "bg-teal-500",
      border: "hover:border-teal-500/50",
      glow: "--glow-color: rgba(20, 184, 166, 0.15)",
    },
    indigo: {
      accent: "text-indigo-500 bg-indigo-500/10",
      progress: "bg-indigo-500",
      border: "hover:border-indigo-500/50",
      glow: "--glow-color: rgba(99, 102, 241, 0.15)",
    },
    rose: {
      accent: "text-rose-500 bg-rose-500/10",
      progress: "bg-rose-500",
      border: "hover:border-rose-500/50",
      glow: "--glow-color: rgba(244, 63, 94, 0.15)",
    },
    purple: {
      accent: "text-purple-500 bg-purple-500/10",
      progress: "bg-purple-500",
      border: "hover:border-purple-500/50",
      glow: "--glow-color: rgba(168, 85, 247, 0.15)",
    },
    amber: {
      accent: "text-amber-500 bg-amber-500/10",
      progress: "bg-amber-500",
      border: "hover:border-amber-500/50",
      glow: "--glow-color: rgba(245, 158, 11, 0.15)",
    },
  };

  const selectedTheme = colorMap[themeColor] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className={`bg-card rounded-3xl p-6 glass border border-border shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden glow-hover ${selectedTheme.border}`}
      style={{ ...({} as any), ...{ "--glow-color": selectedTheme.glow.split(": ")[1] } }}
    >
      {/* Accent Background Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-current opacity-[0.02] text-foreground rounded-full blur-xl pointer-events-none" />

      {/* Header with Icon and Title */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Impact Area</span>
          <h3 className="text-lg font-bold font-display tracking-tight text-foreground mt-0.5">{title}</h3>
        </div>
        <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${selectedTheme.accent}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Hero Stat Indicator */}
      <div className="mt-4 flex items-baseline gap-1 text-4xl font-extrabold font-display tracking-tight text-foreground">
        <AnimatedCounter
          value={statValue}
          prefix={statPrefix}
          suffix={statSuffix}
          duration={1.5}
        />
      </div>

      {/* Description */}
      <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed h-12 overflow-hidden">
        {description}
      </p>

      {/* Visualization Section */}
      <div className="mt-6 space-y-4">
        {/* Progress bar style */}
        {chartType === "bar" && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
              <span>{progressLabel}</span>
              <span className="text-foreground">{progressValue}%</span>
            </div>
            <div className="h-2 w-full bg-muted/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${progressValue}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${selectedTheme.progress}`}
              />
            </div>
          </div>
        )}

        {/* Visual Comparison Chart (Current Gap vs Parity Target) */}
        <div className="bg-muted/5 rounded-2xl p-3 border border-border/40">
          <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Status Comparison
          </div>
          <div className="grid grid-cols-2 gap-4 items-end h-16 pt-2">
            {/* Current Status Bar */}
            <div className="flex flex-col items-center h-full justify-end">
              <div className="w-full bg-muted/10 rounded-t-md h-full flex items-end">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(progressValue / comparisonParity) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className={`w-full rounded-t-md opacity-85 ${selectedTheme.progress}`}
                />
              </div>
              <span className="text-[9px] font-bold text-foreground mt-1 truncate max-w-full">
                Current ({progressValue}%)
              </span>
            </div>

            {/* Target Parity Bar */}
            <div className="flex flex-col items-center h-full justify-end">
              <div className="w-full bg-muted/10 rounded-t-md h-full flex items-end">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="w-full bg-foreground/20 dark:bg-foreground/15 rounded-t-md"
                />
              </div>
              <span className="text-[9px] font-bold text-muted-foreground mt-1 truncate max-w-full">
                Parity ({comparisonParity}%)
              </span>
            </div>
          </div>
          <div className="text-[9px] text-muted-foreground mt-2 text-center">
            {comparisonLabel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
