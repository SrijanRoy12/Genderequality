"use client";

import { motion } from "framer-motion";
import { TrendingUp, GraduationCap, Heart, Award, Briefcase, Lightbulb, BarChart3 } from "lucide-react";
import InfographicCard from "./InfographicCard";

export default function WhyItMatters() {
  const cardsData = [
    {
      title: "Economic Growth",
      statValue: 12,
      statPrefix: "$",
      statSuffix: "T",
      description: "Adding women to the global workforce on equal terms would inject trillions of dollars into global annual GDP by 2030.",
      icon: TrendingUp,
      progressValue: 76,
      progressLabel: "Global Female Workforce Participation",
      comparisonLabel: "Workforce Participation Gap (current vs target)",
      comparisonParity: 100,
      themeColor: "blue" as const,
    },
    {
      title: "Education Access",
      statValue: 90,
      statPrefix: "",
      statSuffix: "%",
      description: "Ensuring girls complete primary and secondary schooling leads to exponential community health and literacy growth.",
      icon: GraduationCap,
      progressValue: 88,
      progressLabel: "Girls' Secondary School Completion Rate",
      comparisonLabel: "Education Literacy Gap (current vs target)",
      comparisonParity: 100,
      themeColor: "teal" as const,
    },
    {
      title: "Healthcare Equity",
      statValue: 98,
      statPrefix: "",
      statSuffix: "%",
      description: "Universal maternal care and reproductive freedom stabilize family structures and increase workforce tenure.",
      icon: Heart,
      progressValue: 82,
      progressLabel: "Maternal Healthcare Quality & Safety Access",
      comparisonLabel: "Healthcare Access Index (current vs target)",
      comparisonParity: 100,
      themeColor: "rose" as const,
    },
    {
      title: "Leadership Representation",
      statValue: 29,
      statPrefix: "",
      statSuffix: "%",
      description: "Inclusive decision-making at governmental levels ensures public budgets directly support welfare and education.",
      icon: Award,
      progressValue: 26,
      progressLabel: "Parliament Seats Held by Women Globally",
      comparisonLabel: "Public Policy Leadership Gap (current vs target)",
      comparisonParity: 50,
      themeColor: "purple" as const,
    },
    {
      title: "Workplace Inclusion",
      statValue: 83,
      statPrefix: "",
      statSuffix: "%",
      description: "Firms with gender-balanced senior leadership teams report higher profitability and employee retention.",
      icon: Briefcase,
      progressValue: 31,
      progressLabel: "Mid-to-Senior Management Diversity Index",
      comparisonLabel: "Executive Position Parity (current vs target)",
      comparisonParity: 50,
      themeColor: "indigo" as const,
    },
    {
      title: "Innovation & Creativity",
      statValue: 3,
      statPrefix: "",
      statSuffix: "x",
      description: "Diverse product development groups are three times more likely to engineer solutions that fit global consumer bases.",
      icon: Lightbulb,
      progressValue: 24,
      progressLabel: "Patents Filed by Gender-Diverse Inventor Teams",
      comparisonLabel: "Technological Patents Output (current vs target)",
      comparisonParity: 50,
      themeColor: "amber" as const,
    },
  ];

  return (
    <section id="impact" className="py-20 md:py-28 bg-card/25 border-y border-border/40 relative">
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -ml-48" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -mr-48" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <BarChart3 className="w-4 h-4" />
            <span>The Business Case</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Why Gender Equality Matters
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            Parity is more than a constitutional right; it is a catalyst for social security and financial resilience. Explore the measurable returns of a balanced world.
          </p>
        </div>

        {/* Infographic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cardsData.map((card) => (
            <InfographicCard
              key={card.title}
              title={card.title}
              statValue={card.statValue}
              statPrefix={card.statPrefix}
              statSuffix={card.statSuffix}
              description={card.description}
              icon={card.icon}
              progressValue={card.progressValue}
              progressLabel={card.progressLabel}
              comparisonLabel={card.comparisonLabel}
              comparisonParity={card.comparisonParity}
              themeColor={card.themeColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
