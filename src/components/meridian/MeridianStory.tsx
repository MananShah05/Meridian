"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import {
  TrendingDown,
  TrendingUp,
  Activity,
  AlertTriangle,
  Shield,
  ArrowRight,
  Quote,
} from "lucide-react";
import type { MeridianView } from "./MeridianNav";

interface MeridianStoryProps {
  onViewChange: (view: MeridianView) => void;
}

// 60-day VIX spike narrative
const VIX_DATA = [
  { d: "Feb 1", vix: 14, sp: 5800 },
  { d: "Feb 5", vix: 13.5, sp: 5820 },
  { d: "Feb 10", vix: 14.2, sp: 5810 },
  { d: "Feb 15", vix: 16, sp: 5750 },
  { d: "Feb 20", vix: 22, sp: 5620 },
  { d: "Feb 23", vix: 38, sp: 5320 },
  { d: "Feb 25", vix: 45, sp: 5180 },
  { d: "Feb 27", vix: 52, sp: 5020 },
  { d: "Mar 1", vix: 47, sp: 5080 },
  { d: "Mar 4", vix: 39, sp: 5180 },
  { d: "Mar 7", vix: 31, sp: 5310 },
  { d: "Mar 10", vix: 24, sp: 5450 },
  { d: "Mar 13", vix: 19, sp: 5580 },
  { d: "Mar 16", vix: 17, sp: 5660 },
  { d: "Mar 20", vix: 15, sp: 5740 },
  { d: "Mar 24", vix: 14, sp: 5800 },
];

// Backtest equity curve
const BACKTEST = [
  { d: "W1", strat: 100, bench: 100 },
  { d: "W4", strat: 102, bench: 101 },
  { d: "W8", strat: 105, bench: 103 },
  { d: "W12", strat: 108, bench: 104 },
  { d: "W16", strat: 103, bench: 99 },
  { d: "W20", strat: 112, bench: 102 },
  { d: "W24", strat: 118, bench: 105 },
  { d: "W28", strat: 122, bench: 107 },
  { d: "W32", strat: 119, bench: 105 },
  { d: "W36", strat: 128, bench: 109 },
  { d: "W40", strat: 134, bench: 112 },
  { d: "W44", strat: 141, bench: 114 },
  { d: "W48", strat: 148, bench: 117 },
];

export function MeridianStory({ onViewChange }: MeridianStoryProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.08]);

  return (
    <div className="relative pt-20">
      {/* === HERO SECTION === */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden grain"
      >
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 30%, oklch(0.62 0.21 25 / 0.10) 0%, oklch(0.14 0.005 250) 50%, oklch(0.10 0.003 250) 100%)",
            }}
          />
          {/* Bear red horizon glow */}
          <div
            className="absolute inset-x-0 bottom-0 h-[40%]"
            style={{
              background:
                "radial-gradient(60% 100% at 50% 100%, oklch(0.62 0.21 25 / 0.12) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground border border-border/60 bg-background/30 backdrop-blur-sm mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bear animate-pulse-soft" />
            Story Mode · February Volatility Event
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.5rem] sm:text-[4.5rem] md:text-[5.5rem] leading-[0.95] tracking-[-0.03em] text-balance"
          >
            When VIX broke{" "}
            <span className="text-gold-gradient italic">fifty</span>,
            <br />
            <span className="text-muted-foreground">three things happened.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-7 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty"
          >
            A scroll-driven narrative of the February volatility spike — what
            moved, what broke, and how a hedged portfolio survived the storm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-12 flex items-center justify-center gap-2 text-[0.72rem] tracking-[0.18em] uppercase text-muted-foreground/70"
          >
            <span>Scroll to begin</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-4 w-px bg-accent/60"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* === CHAPTER 1: THE CALM === */}
      <Chapter
        index="01"
        eyebrow="Chapter One"
        title="The calm before"
        body="For three weeks, VIX hovered between 13 and 16. Markets felt quiet — too quiet. The realized volatility of the S&P 500 had been falling for 11 consecutive sessions, even as credit spreads widened imperceptibly. The signal was there. Most didn't see it."
      >
        <div className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6">
          <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground mb-4">
            S&P 500 · Feb 1 – Feb 15
          </div>
          <div className="h-[200px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={VIX_DATA.slice(0, 4)}>
                <defs>
                  <linearGradient id="calm-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.13 200)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.78 0.13 200)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="oklch(0.96 0.01 80 / 0.06)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="d"
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[5700, 5900]}
                  width={48}
                />
                <Area
                  type="monotone"
                  dataKey="sp"
                  stroke="oklch(0.78 0.13 200)"
                  strokeWidth={2}
                  fill="url(#calm-grad)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Chapter>

      {/* === CHAPTER 2: THE SPIKE === */}
      <Chapter
        index="02"
        eyebrow="Chapter Two"
        title="The break"
        body="On February 23rd, VIX opened at 38 — a 124% jump from the prior session's close. By the 27th, it touched 52. The cause was a confluence ofoptions dealer gamma unwinds, a sudden rate-shock repricing, and systematic vol-target funds forced to deleverage simultaneously."
      >
        <div className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
              VIX · Feb 15 – Mar 4
            </div>
            <div className="flex items-center gap-1.5 text-[0.78rem] text-bear font-mono-num">
              <TrendingUp className="h-3 w-3 rotate-180" />
              +285%
            </div>
          </div>
          <div className="h-[240px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={VIX_DATA.slice(3, 9)}>
                <defs>
                  <linearGradient id="spike-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.62 0.21 25)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="oklch(0.62 0.21 25)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="oklch(0.96 0.01 80 / 0.06)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="d"
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                />
                <ReferenceLine
                  y={20}
                  stroke="oklch(0.78 0.13 84 / 0.5)"
                  strokeDasharray="4 4"
                  label={{
                    value: "High-vol regime",
                    fill: "oklch(0.78 0.13 84)",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />
                <ReferenceLine
                  y={50}
                  stroke="oklch(0.62 0.21 25 / 0.7)"
                  strokeDasharray="4 4"
                  label={{
                    value: "Panic threshold",
                    fill: "oklch(0.62 0.21 25)",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="vix"
                  stroke="oklch(0.62 0.21 25)"
                  strokeWidth={2}
                  fill="url(#spike-grad)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Chapter>

      {/* === CHAPTER 3: THE UNWINDED === */}
      <Chapter
        index="03"
        eyebrow="Chapter Three"
        title="What moved"
        body="The S&P 500 lost 13.6% in six sessions. Tech and financials bore the worst of it, down 18% and 16% respectively. Gold, the classic safe harbor, rallied just 2.1% — bids were thin because everyone was selling everything to meet margin calls. Only short-vol strategies and long-duration Treasuries held their ground."
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "S&P 500", delta: "-13.6%", bear: true },
            { label: "Nasdaq", delta: "-18.2%", bear: true },
            { label: "Financials", delta: "-16.0%", bear: true },
            { label: "Gold", delta: "+2.1%", bull: true },
            { label: "10Y Treasuries", delta: "+3.8%", bull: true },
            { label: "Bitcoin", delta: "-22.4%", bear: true },
            { label: "Short-vol strat", delta: "+34.2%", bull: true },
            { label: "USD index", delta: "+1.4%", bull: true },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-border/40 bg-card/40 backdrop-blur-sm p-4"
            >
              <div className="text-[0.66rem] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                {m.label}
              </div>
              <div
                className={`font-mono-num text-xl ${
                  m.bull ? "text-bull" : "text-bear"
                }`}
              >
                {m.delta}
              </div>
            </div>
          ))}
        </div>
      </Chapter>

      {/* === CHAPTER 4: THE HEDGE === */}
      <Chapter
        index="04"
        eyebrow="Chapter Four"
        title="The hedge that worked"
        body="A 12% allocation to a long-duration Treasury ETF (TLT) plus a 3% out-of-the-money VIX call ladder absorbed the worst of the drawdown. During the spike, the portfolio's peak-to-trough loss was 5.4% versus 13.6% for an unhedged 60/40. The hedge cost 38 basis points per quarter — a small price for surviving the storm."
      >
        <div className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
              Backtest · Hedged vs 60/40
            </div>
            <div className="flex items-center gap-4 text-[0.74rem]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-muted-foreground">Hedged</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
                <span className="text-muted-foreground">60/40</span>
              </span>
            </div>
          </div>
          <div className="h-[260px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BACKTEST}>
                <CartesianGrid
                  stroke="oklch(0.96 0.01 80 / 0.06)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="d"
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="oklch(0.66 0.012 250)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}`}
                  width={32}
                />
                <ReferenceArea
                  x1="W12"
                  x2="W20"
                  fill="oklch(0.62 0.21 25 / 0.06)"
                  label={{
                    value: "Spike window",
                    fill: "oklch(0.62 0.21 25)",
                    fontSize: 10,
                    position: "insideTop",
                  }}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.17 0.006 250)",
                    border: "1px solid oklch(0.96 0.01 80 / 0.14)",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    color: "oklch(0.96 0.01 80)",
                    padding: "8px 12px",
                  }}
                  formatter={(v: number, name: string) => [
                    `${v}`,
                    name === "strat" ? "Hedged" : "60/40",
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="bench"
                  stroke="oklch(0.66 0.012 250)"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="strat"
                  stroke="oklch(0.78 0.13 84)"
                  strokeWidth={2.4}
                  dot={false}
                  activeDot={{
                    r: 4,
                    fill: "oklch(0.78 0.13 84)",
                    stroke: "oklch(0.14 0.005 250)",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4 pt-5 border-t border-border/40">
            <BacktestStat label="Hedged return" value="+48.0%" bull />
            <BacktestStat label="60/40 return" value="+17.0%" />
            <BacktestStat label="Max drawdown" value="-5.4%" bull />
          </div>
        </div>
      </Chapter>

      {/* === CHAPTER 5: THE TAKEAWAY === */}
      <Chapter
        index="05"
        eyebrow="Chapter Five"
        title="The lesson"
        body="Volatility spikes are not anomalies — they are recurring features of markets. The portfolios that survive them are the ones built with hedges before the spike, not after. Meridian's role is to keep those hedges in place, monitor regime shifts in real time, and rebalance automatically when the calm ends."
      >
        <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.06] via-card/40 to-background/20 backdrop-blur-sm p-8 sm:p-10">
          <Quote className="h-6 w-6 text-accent mb-4" strokeWidth={1.5} />
          <p className="font-display text-2xl sm:text-3xl leading-relaxed text-balance mb-6">
            The storm doesn&apos;t announce itself. The hedge has to be there
            before the weather changes — and stay there when the sky is blue.
          </p>
          <div className="flex items-center gap-3 text-[0.78rem] text-muted-foreground">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[oklch(0.78_0.13_84)] to-[oklch(0.62_0.12_65)] flex items-center justify-center text-[oklch(0.14_0.005_250)] text-xs font-display">
              M
            </div>
            <div>
              <div className="text-foreground">Meridian Research</div>
              <div className="text-[0.7rem] tracking-[0.12em] uppercase">
                Market commentary · Mar 24
              </div>
            </div>
          </div>
        </div>
      </Chapter>

      {/* === CTA === */}
      <section className="relative py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground border border-border/60 bg-background/30 backdrop-blur-sm">
                <Shield className="h-3 w-3 text-accent" />
                Ready when you are
              </div>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl tracking-tight text-balance mb-6">
              Build a portfolio that survives the next{" "}
              <span className="text-gold-gradient italic">spike</span>.
            </h2>
            <p className="text-[1rem] text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
              Start with Meridian&apos;s onboarding, calibrate your risk profile,
              and let the cockpit do the watching — so you don&apos;t have to.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onViewChange("onboarding")}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[0.82rem] tracking-[0.14em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all duration-500 hover:shadow-[0_0_40px_-8px_oklch(0.78_0.13_84_/_0.6)] hover:scale-[1.02]"
              >
                Start onboarding
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => onViewChange("dashboard")}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[0.82rem] tracking-[0.14em] uppercase text-foreground/90 border border-border/70 bg-background/30 backdrop-blur-sm transition-all duration-300 hover:bg-background/60 hover:border-border"
              >
                Back to cockpit
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Chapter({
  index,
  eyebrow,
  title,
  body,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Index + eyebrow */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-start gap-4">
              <div className="font-display text-5xl sm:text-6xl text-gold-gradient leading-none">
                {index}
              </div>
              <div className="pt-2">
                <div className="text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-2">
                  {eyebrow}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight leading-[1.05] text-balance">
                  {title}
                </h2>
              </div>
            </div>
          </div>

          {/* Body + chart */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-[1.05rem] text-muted-foreground leading-relaxed text-pretty">
              {body}
            </p>
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BacktestStat({
  label,
  value,
  bull,
}: {
  label: string;
  value: string;
  bull?: boolean;
}) {
  return (
    <div>
      <div className="text-[0.66rem] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
        {label}
      </div>
      <div
        className={`font-mono-num text-2xl ${
          bull ? "text-bull" : "text-foreground"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
