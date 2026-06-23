"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Shield,
  Sparkles,
  TrendingUp,
  LineChart,
  Globe2,
  Layers,
} from "lucide-react";
import type { MeridianView } from "./MeridianNav";

interface MeridianHeroProps {
  onViewChange: (view: MeridianView) => void;
}

const SIGNALS = [
  { label: "S&P 500", value: "5,847.32", delta: "+0.84%", bull: true },
  { label: "NASDAQ", value: "18,432.18", delta: "+1.12%", bull: true },
  { label: "VIX", value: "14.21", delta: "-3.40%", bull: false },
  { label: "GOLD", value: "2,684.10", delta: "+0.42%", bull: true },
  { label: "BTC", value: "67,432", delta: "-1.23%", bull: false },
  { label: "10Y", value: "4.218", delta: "+0.04", bull: false },
];

const PILLARS = [
  {
    icon: TrendingUp,
    title: "Clarity, not clutter",
    body: "Market intelligence distilled into the few signals that actually move your net worth — no terminal friction, no noise.",
  },
  {
    icon: Shield,
    title: "Trust by design",
    body: "Bank-grade linking, tokenized credentials, and a calm UI that makes complex financial decisions feel considered, not coerced.",
  },
  {
    icon: Sparkles,
    title: "Intelligence, narrated",
    body: "An AI cockpit that turns your positions, spending, and market context into one coherent story you can act on.",
  },
];

export function MeridianHero({ onViewChange }: MeridianHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yContent = useTransform(scrollYProgress, [0, 0.7], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={ref} className="relative min-h-screen w-full overflow-hidden grain">
      {/* === Layered cinematic background === */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Base radial wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 0%, oklch(0.22 0.02 250) 0%, oklch(0.14 0.005 250) 45%, oklch(0.10 0.003 250) 100%)",
          }}
        />
        {/* Gold horizon glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%]"
          style={{
            background:
              "radial-gradient(80% 100% at 50% 100%, oklch(0.78 0.13 84 / 0.18) 0%, oklch(0.78 0.13 84 / 0.06) 30%, transparent 70%)",
          }}
        />
        {/* Top cool wash */}
        <div
          className="absolute inset-x-0 top-0 h-[40%]"
          style={{
            background:
              "radial-gradient(60% 80% at 50% 0%, oklch(0.78 0.13 200 / 0.10) 0%, transparent 60%)",
          }}
        />
        {/* Drifting grid lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="mrd-grid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="oklch(0.96 0.01 80)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mrd-grid)" />
        </svg>
        {/* Animated horizon line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 top-[58%] h-px origin-left"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.78 0.13 84 / 0.5) 30%, oklch(0.78 0.13 84 / 0.8) 50%, oklch(0.78 0.13 84 / 0.5) 70%, transparent)",
          }}
        />
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[22%] left-[12%] h-1.5 w-1.5 rounded-full bg-accent/60"
          style={{ boxShadow: "0 0 24px oklch(0.78 0.13 84 / 0.8)" }}
        />
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
          className="absolute top-[35%] right-[18%] h-1 w-1 rounded-full bg-cyan/70"
          style={{ boxShadow: "0 0 18px oklch(0.78 0.13 200 / 0.7)" }}
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute bottom-[28%] left-[28%] h-1 w-1 rounded-full bg-accent/50"
          style={{ boxShadow: "0 0 16px oklch(0.78 0.13 84 / 0.6)" }}
        />
      </motion.div>

      {/* === Live market ticker === */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute top-14 sm:top-16 lg:top-[4.5rem] inset-x-0 z-10 border-y border-border/40 bg-background/40 backdrop-blur-sm overflow-hidden"
      >
        <div className="flex animate-ticker whitespace-nowrap py-2">
          {[...SIGNALS, ...SIGNALS, ...SIGNALS].map((sig, i) => (
            <div key={i} className="flex items-center gap-2 px-4 sm:px-6 text-[0.72rem] sm:text-[0.78rem]">
              <span className="text-muted-foreground tracking-[0.14em] uppercase text-[0.7rem]">
                {sig.label}
              </span>
              <span className="font-mono-num text-foreground">{sig.value}</span>
              <span
                className={`font-mono-num ${
                  sig.bull ? "text-bull" : "text-bear"
                }`}
              >
                {sig.delta}
              </span>
              <span className="text-border mx-2">·</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* === Hero content === */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-36 sm:pt-48 lg:pt-56 pb-32 sm:pb-40"
      >
        <motion.div
          style={{ y: yContent }}
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[0.6rem] sm:text-[0.7rem] tracking-[0.14rem] sm:tracking-[0.18em] uppercase text-muted-foreground border border-border/60 bg-background/30 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bull animate-pulse-soft" />
            <span>Financial Intelligence Interface</span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="text-accent">v1.0 Preview</span>
          </motion.div>

          {/* Display headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 font-display text-[2.25rem] xs:text-[2.5rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[6.25rem] leading-[0.95] tracking-[-0.03em] text-pretty"
          >
            The line between
            <br />
            <span className="text-gold-gradient italic">money</span> and{" "}
            <span className="text-gold-gradient italic">clarity</span>
            <br />
            <span className="text-muted-foreground">finds its meridian.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-6 sm:mt-8 max-w-xl sm:max-w-2xl text-[0.95rem] sm:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty px-2"
          >
            Meridian is a premium financial cockpit — a calm, editorial, and
            cinematic interface for understanding money, markets, risk, and the
            shape of your own financial life.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => onViewChange("onboarding")}
              className="group relative inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-[0.76rem] sm:text-[0.82rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all duration-500 hover:shadow-[0_0_40px_-8px_oklch(0.78_0.13_84_/_0.6)] hover:scale-[1.02] w-full sm:w-auto"
            >
              Start Analysis
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => onViewChange("dashboard")}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-[0.76rem] sm:text-[0.82rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-foreground/90 border border-border/70 bg-background/30 backdrop-blur-sm transition-all duration-300 hover:bg-background/60 hover:border-border w-full sm:w-auto"
            >
              View Demo
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-[0.62rem] sm:text-[0.72rem] tracking-[0.12rem] sm:tracking-[0.16em] uppercase text-muted-foreground/80 px-2"
          >
            <span className="flex items-center gap-1.5">
              <Shield className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent" /> Bank-grade linking
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="flex items-center gap-1.5">
              <Layers className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent" /> Tokenized credentials
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="flex items-center gap-1.5">
              <Globe2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent" /> 12,000+ institutions
            </span>
          </motion.div>
        </motion.div>

        {/* Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 sm:mt-24 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 rounded-2xl overflow-hidden border border-border/30"
        >
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3 + i * 0.12 }}
              className="bg-card/40 backdrop-blur-sm p-6 sm:p-8 lg:p-10 group hover:bg-card/60 transition-colors duration-500"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-2 rounded-full bg-accent/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p.icon className="relative h-5 w-5 text-accent mt-1" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl tracking-tight mb-2 sm:mb-3">
                    {p.title}
                  </h3>
                  <p className="text-[0.86rem] sm:text-[0.92rem] text-muted-foreground leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer signal — preview of the dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 sm:mt-16 lg:mt-20 rounded-2xl sm:rounded-3xl border border-border/40 overflow-hidden glass"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-border/20">
            <div className="lg:col-span-7 bg-background/40 p-6 sm:p-8 lg:p-12">
              <div className="flex items-center gap-2 text-[0.66rem] sm:text-[0.7rem] tracking-[0.14rem] sm:tracking-[0.18em] uppercase text-muted-foreground mb-4 sm:mb-6">
                <LineChart className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent" />
                Live preview
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3 sm:mb-4 text-balance">
                A dashboard that tells you the truth about your money.
              </h3>
              <p className="text-[0.88rem] sm:text-[0.95rem] text-muted-foreground leading-relaxed mb-6 sm:mb-8 max-w-xl">
                Net worth, spending, market exposure, and risk — synthesized into
                one calm surface. No vanity metrics. Just the signals that move
                you forward.
              </p>
              <button
                onClick={() => onViewChange("dashboard")}
                className="group inline-flex items-center gap-2 text-[0.76rem] sm:text-[0.82rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-accent hover:text-accent/80 transition-colors"
              >
                Enter the cockpit
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
            <div className="lg:col-span-5 bg-background/20 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-4 sm:gap-5">
              <PreviewMetric label="Net worth" value="$1,284,932" delta="+4.2% MTD" bull />
              <div className="hairline" />
              <PreviewMetric label="Liquid" value="$284,932" delta="+1.8% MTD" bull />
              <div className="hairline" />
              <PreviewMetric label="Risk score" value="62 / 100" delta="Moderate" neutral />
              <div className="hairline" />
              <PreviewMetric label="VIX exposure" value="Low" delta="Hedged" neutral />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function PreviewMetric({
  label,
  value,
  delta,
  bull,
  neutral,
}: {
  label: string;
  value: string;
  delta: string;
  bull?: boolean;
  neutral?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <div className="min-w-0">
        <div className="text-[0.62rem] sm:text-[0.7rem] tracking-[0.12rem] sm:tracking-[0.16em] uppercase text-muted-foreground mb-1">
          {label}
        </div>
        <div className="font-mono-num text-lg sm:text-2xl text-foreground">{value}</div>
      </div>
      <div
        className={`font-mono-num text-[0.7rem] sm:text-[0.78rem] tracking-wide flex-shrink-0 ${
          neutral ? "text-muted-foreground" : bull ? "text-bull" : "text-bear"
        }`}
      >
        {delta}
      </div>
    </div>
  );
}
