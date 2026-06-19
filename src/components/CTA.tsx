"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ShieldCheck, HeartHandshake, Gift, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    // Trigger premium canvas-confetti explosion
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3a86ff", "#00f0ff", "#00b4d8", "#ffffff"],
    });

    setSubmitted(true);
    setEmail("");
  };

  const handleCTAClick = (action: string) => {
    // Trigger smaller side confettis
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#3a86ff", "#00f0ff"],
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#3a86ff", "#00f0ff"],
    });
  };

  return (
    <section id="cta" className="py-24 md:py-32 relative overflow-hidden bg-slate-950 text-white">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-blue-950 to-indigo-950 bg-[length:400%_400%] animate-gradient opacity-90 pointer-events-none" />

      {/* Geometric Vector Mesh - Inspired by presentation */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none stroke-cyan-500"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path d="M-10,50 L110,50 M50,-10 L50,110" strokeWidth="0.5" />
        <path d="M0,0 L100,100 M0,100 L100,0" strokeWidth="0.25" />
        <circle cx="50" cy="50" r="30" fill="none" strokeWidth="0.25" />
        <circle cx="50" cy="50" r="10" fill="none" strokeWidth="0.25" />
        <polygon points="10,10 90,10 90,90 10,90" fill="none" strokeWidth="0.15" />
      </svg>

      {/* Circular glow overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/50 border border-cyan-800/30 rounded-full py-1.5 px-4">
            Act Now For Equality
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight tracking-tight text-white max-w-4xl mx-auto">
            Together We Can Build A More Equal Future
          </h2>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Every step forward matters. Join our collaborative network of corporate partners, NGO leaders, and individual advocates dedicating tools and resources to achieve global parity.
          </p>
        </motion.div>

        {/* 4 Interactive CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 mb-16"
        >
          {/* Join Campaign */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleCTAClick("campaign")}
            className="py-4 px-5 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex flex-col items-center gap-3 border border-primary-foreground/10"
          >
            <ShieldCheck className="w-5 h-5 text-cyan-300" />
            <span>Join Campaign</span>
          </motion.button>

          {/* Volunteer */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleCTAClick("volunteer")}
            className="py-4 px-5 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex flex-col items-center gap-3"
          >
            <HeartHandshake className="w-5 h-5 text-slate-950" />
            <span>Volunteer</span>
          </motion.button>

          {/* Donate */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleCTAClick("donate")}
            className="py-4 px-5 rounded-2xl bg-card/10 hover:bg-card/25 text-white border border-slate-700/80 font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer flex flex-col items-center gap-3 backdrop-blur-sm"
          >
            <Gift className="w-5 h-5 text-cyan-400" />
            <span>Donate</span>
          </motion.button>

          {/* Learn More */}
          <motion.a
            href="#about"
            className="py-4 px-5 rounded-2xl bg-card/10 hover:bg-card/25 text-white border border-slate-700/80 font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer flex flex-col items-center justify-center gap-3 backdrop-blur-sm"
          >
            <HelpCircle className="w-5 h-5 text-slate-300" />
            <span>Learn More</span>
          </motion.a>
        </motion.div>

        {/* Newsletter Subscription Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-2xl mx-auto p-6 md:p-8 rounded-[32px] bg-slate-900/50 backdrop-blur-md border border-slate-800/80 shadow-2xl"
        >
          <h3 className="text-lg md:text-xl font-bold font-display tracking-tight text-white mb-2">
            Subscribe for Campaign Updates
          </h3>
          <p className="text-xs text-slate-400 mb-6">
            Get regular legislative summaries, economic reports, and regional case studies directly.
          </p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3"
                exit={{ opacity: 0, y: -10 }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-grow py-3 px-5 rounded-full bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm transition-colors"
                />
                <button
                  type="submit"
                  className="py-3 px-6 rounded-full bg-primary hover:bg-primary/95 text-white font-semibold text-sm cursor-pointer shadow-md flex items-center justify-center gap-2 flex-shrink-0"
                >
                  Subscribe
                  <Send className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-cyan-400 py-3 font-semibold text-sm border border-cyan-500/20 bg-cyan-950/20 rounded-2xl"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Subscription successful! Thank you for joining.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
