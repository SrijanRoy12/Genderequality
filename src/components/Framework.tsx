"use client";

import { motion } from "framer-motion";
import { Compass, ShieldCheck, Heart, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function Framework() {
  const pillars = [
    {
      title: "Economic Resilience",
      desc: "Inclusive workforces buffer markets against downturns and expand consumer capacity.",
      icon: TrendingUp,
      color: "text-blue-500 bg-blue-500/10",
    },
    {
      title: "Social Cohesion",
      desc: "Equitable policy standards reduce income disparity and build robust local community trust.",
      icon: Heart,
      color: "text-teal-500 bg-teal-500/10",
    },
    {
      title: "Systemic Innovation",
      desc: "Diverse viewpoints expand problem-solving paths, leading to faster scientific & technical breakthroughs.",
      icon: Sparkles,
      color: "text-indigo-500 bg-indigo-500/10",
    },
    {
      title: "Sustainable Development",
      desc: "Equitable education access accelerates community health outcomes and general literacy standards.",
      icon: ShieldCheck,
      color: "text-purple-500 bg-purple-500/10",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-card/25 border-y border-border/40 relative">
      {/* Background visual shapes */}
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none -ml-32" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Premium Graphic Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            {/* Outline Glow behind image */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary to-accent rounded-[32px] opacity-15 blur-md pointer-events-none" />

            <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-[30px] overflow-hidden border border-border shadow-xl bg-card">
              <Image
                src="/framework_collaboration.png"
                alt="Strategic Teamwork and Parity Framework"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Float Badge overlay */}
              <div className="absolute top-4 right-4 bg-slate-900/90 text-white rounded-full py-1.5 px-3 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm border border-slate-700">
                Pillar Foundation
              </div>
            </div>

            {/* Decorative layout dots */}
            <div className="absolute -bottom-8 -left-8 grid grid-cols-4 gap-2 opacity-25">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-foreground" />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Copy & Indicators */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest mb-2">
                <Compass className="w-4 h-4" />
                <span>The Roadmap</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
                Introduction & Framework
              </h2>
              <p className="mt-4 text-base md:text-lg font-medium leading-relaxed text-foreground/90 border-l-4 border-primary pl-4">
                Gender equality serves as the foundation of sustainable economic resilience, social cohesion, systemic innovation, and long-term global development.
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                By setting equal standards across corporate structures and civic governance, societies build resilient institutions capable of facing modern macro challenges.
              </p>
            </div>

            {/* Framework Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg flex-shrink-0 ${pillar.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-sm tracking-tight text-foreground">{pillar.title}</h4>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
