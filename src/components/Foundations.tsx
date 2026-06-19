"use client";

import { motion } from "framer-motion";
import { Scale, Briefcase, HeartHandshake, Users, Milestone } from "lucide-react";

const pillars = [
  {
    title: "Legal & Policy Parity",
    desc: "Protect fundamental civil rights, ensure rigorous pay transparency standards, and strengthen equal opportunity labor laws.",
    icon: Scale,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    glow: "rgba(59, 130, 246, 0.15)",
  },
  {
    title: "Economic Access",
    desc: "Guarantee equal access to quality employment, startup credit, modern technology platforms, entrepreneurship, and financial resources.",
    icon: Briefcase,
    color: "text-teal-500 bg-teal-500/10 border-teal-500/20",
    glow: "rgba(20, 184, 166, 0.15)",
  },
  {
    title: "Redefined Care",
    desc: "Establish subsidized child care systems, balanced parental leave policies, and equitable sharing of household caregiving responsibilities.",
    icon: HeartHandshake,
    color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    glow: "rgba(99, 102, 241, 0.15)",
  },
  {
    title: "Socio-Cultural Shifting",
    desc: "Promote inclusive public education curricula, dismantle limiting gender stereotypes, and expand leadership representation in civic institutions.",
    icon: Users,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    glow: "rgba(168, 85, 247, 0.15)",
  },
];

export default function Foundations() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="pillars" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Accent Light Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-40" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <Milestone className="w-4 h-4" />
            <span>Pillars of Equality</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Foundations of Balance
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            True parity is achieved through balanced intervention. We support four foundational pillars to dismantle barriers and foster sustainable community success.
          </p>
        </div>

        {/* Foundations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="bg-card rounded-3xl p-6 glass border border-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between glow-hover"
                style={{ ...({} as any), ...{ "--glow-color": pillar.glow } }}
              >
                <div>
                  {/* Icon Frame */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${pillar.color} mb-6`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {/* Title */}
                  <h3 className="text-lg font-bold font-display tracking-tight text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                {/* Sub-action link */}
                <div className="mt-8 border-t border-border/60 pt-4 flex items-center justify-between text-[11px] font-bold text-primary hover:text-primary/95 transition-colors cursor-pointer">
                  <span>Explore initiatives</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
