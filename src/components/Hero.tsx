"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Award, TrendingUp, DollarSign, Activity } from "lucide-react";
import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const stats = [
    {
      value: 100,
      prefix: "",
      suffix: "%",
      label: "Equal Opportunity",
      desc: "Legal rights & access target",
      icon: Award,
      color: "text-blue-500 bg-blue-500/10",
    },
    {
      value: 26,
      prefix: "+",
      suffix: "%",
      label: "Inclusive Growth",
      desc: "Global GDP expansion boost",
      icon: TrendingUp,
      color: "text-teal-500 bg-teal-500/10",
    },
    {
      value: 12,
      prefix: "$",
      suffix: "T+",
      label: "Economic Empowerment",
      desc: "Annual value added by parity",
      icon: DollarSign,
      color: "text-indigo-500 bg-indigo-500/10",
    },
    {
      value: 92,
      prefix: "",
      suffix: "/100",
      label: "Social Progress",
      desc: "Target basic rights index",
      icon: Activity,
      color: "text-purple-500 bg-purple-500/10",
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 md:pt-32 pb-12 overflow-hidden bg-background">
      {/* Floating Geometric Polygon Overlays - Inspired by presentation */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-48 -mt-24" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none -ml-36 -mb-24" />

      {/* SVG Polygons background elements */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none dark:opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="poly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <polygon points="120,80 240,40 180,180" fill="url(#poly-grad)" />
        <polygon points="800,200 950,150 900,320" fill="url(#poly-grad)" />
        <polygon points="350,600 500,450 420,680" fill="url(#poly-grad)" />
      </svg>

      {/* Main Grid Hero Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">
        {/* Left text column */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8 text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider w-fit">
            <span>Global NGO & Corporate Coalition</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-foreground"
          >
            The Path to <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent">Parity</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg lg:text-xl font-medium leading-relaxed text-muted-foreground max-w-2xl border-l-4 border-accent pl-4 py-1"
          >
            "Gender Equality is not simply a fundamental human right, but the ultimate engine of global progress and shared development."
          </motion.p>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#about"
              className="py-3.5 px-8 rounded-full bg-primary hover:bg-primary/95 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#cta"
              className="py-3.5 px-8 rounded-full border border-border bg-card/60 backdrop-blur-sm text-foreground hover:text-primary hover:border-primary transition-all font-bold text-sm cursor-pointer shadow-sm"
            >
              Join The Movement
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right graphical illustration column */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center relative z-10"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          {/* Visual card with poly outline */}
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[36px] overflow-hidden glass shadow-2xl border border-border group">
            {/* Geometric Polygonal overlay shape */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 z-10" />

            {/* Black & White Gender Equality generated image */}
            <div className="absolute inset-0 bg-neutral-900">
              <Image
                src="/gender_equality_hero.png"
                alt="Gender Equality Artistic Representation"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover mix-blend-luminosity opacity-85 group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            {/* Glowing active shape lines overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 bg-slate-900/80 backdrop-blur-md rounded-2xl p-4 border border-slate-700 text-white">
              <h3 className="font-bold text-sm font-display tracking-tight text-cyan-400">Foundations of Balance</h3>
              <p className="text-[11px] text-slate-300 mt-1">Strengthening rights, economic tools, and cultural dialogue globally.</p>
            </div>
          </div>

          {/* Background decorative polygons */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 w-20 h-20 bg-primary/20 backdrop-blur-sm rounded-2xl border border-primary/30 -rotate-12 pointer-events-none hidden sm:block"
          />
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30 pointer-events-none hidden sm:block"
          />
        </motion.div>
      </div>

      {/* Stats and Scroll down Panel */}
      <div className="max-w-7xl mx-auto px-6 w-full mt-16 md:mt-20 z-10">
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-4 md:p-5 border border-border shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className={`p-3 rounded-xl flex-shrink-0 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-black font-display tracking-tight text-foreground">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      duration={1.8}
                    />
                  </div>
                  <div className="text-xs font-bold text-foreground mt-0.5 tracking-tight">{stat.label}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center justify-center mt-12 md:mt-16 text-muted-foreground select-none">
          <a href="#about" className="flex flex-col items-center gap-1.5 hover:text-primary transition-colors group">
            <span className="text-[10px] font-bold uppercase tracking-widest group-hover:translate-y-0.5 transition-transform">Scroll to Explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-primary" />
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
}
