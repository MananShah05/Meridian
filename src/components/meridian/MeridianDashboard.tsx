"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Send,
  Wallet,
  CreditCard,
  PieChart,
  Activity,
  Bell,
  Settings,
  Search,
  Shield,
  Target,
  AlertTriangle,
  CheckCircle2,
  Zap,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart as RePieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { MeridianMark } from "./shared/MeridianLogo";
import type { MeridianView } from "./MeridianNav";

interface MeridianDashboardProps {
  onViewChange: (view: MeridianView) => void;
  onSignOut?: () => void;
}

const NET_WORTH_DATA = [
  { m: "Jan", v: 1084000, bench: 1060000 },
  { m: "Feb", v: 1098000, bench: 1075000 },
  { m: "Mar", v: 1089000, bench: 1080000 },
  { m: "Apr", v: 1124000, bench: 1092000 },
  { m: "May", v: 1158000, bench: 1108000 },
  { m: "Jun", v: 1142000, bench: 1120000 },
  { m: "Jul", v: 1189000, bench: 1135000 },
  { m: "Aug", v: 1212000, bench: 1150000 },
  { m: "Sep", v: 1198000, bench: 1165000 },
  { m: "Oct", v: 1248000, bench: 1180000 },
  { m: "Nov", v: 1269000, bench: 1198000 },
  { m: "Dec", v: 1284932, bench: 1215000 },
];

const ALLOCATION = [
  { name: "Equities", value: 52, color: "oklch(0.78 0.13 84)" },
  { name: "Bonds", value: 18, color: "oklch(0.78 0.13 200)" },
  { name: "Real estate", value: 14, color: "oklch(0.72 0.16 152)" },
  { name: "Crypto", value: 8, color: "oklch(0.62 0.21 25)" },
  { name: "Cash", value: 8, color: "oklch(0.66 0.012 250)" },
];

const SPENDING = [
  { cat: "Housing", v: 4200 },
  { cat: "Food", v: 1280 },
  { cat: "Transport", v: 740 },
  { cat: "Shopping", v: 920 },
  { cat: "Health", v: 380 },
  { cat: "Other", v: 540 },
];

const SIGNALS = [
  { label: "S&P 500", value: "5,847.32", delta: "+0.84%", bull: true },
  { label: "VIX", value: "14.21", delta: "-3.40%", bull: false },
  { label: "10Y Yield", value: "4.218", delta: "+0.04", bull: false },
  { label: "Gold", value: "2,684.10", delta: "+0.42%", bull: true },
  { label: "BTC", value: "67,432", delta: "-1.23%", bull: false },
  { label: "USD/EUR", value: "1.0824", delta: "+0.12%", bull: true },
];

const TIMELINE = [
  {
    time: "Today · 09:14",
    title: "Rebalance signal triggered",
    body: "Equities allocation drifted to 52.4% (target 50%). Suggest trimming $4.2K from VTI.",
    tag: "Action",
    tagColor: "text-accent",
  },
  {
    time: "Today · 08:02",
    title: "VIX dropped below 15",
    body: "Volatility regime shift to low. Hedge ratio auto-reduced by 12%.",
    tag: "Market",
    tagColor: "text-cyan",
  },
  {
    time: "Yesterday · 16:45",
    title: "Monthly contribution posted",
    body: "$3,500 transferred from Chase Checking → Fidelity Brokerage.",
    tag: "Flow",
    tagColor: "text-bull",
  },
  {
    time: "Yesterday · 11:20",
    title: "Spending anomaly detected",
    body: "Shopping category 38% above 90-day average. Reviewing transactions.",
    tag: "Anomaly",
    tagColor: "text-bear",
  },
];

const AI_SUGGESTIONS = [
  "How did this month compare to last?",
  "What's my exposure to tech?",
  "When can I retire?",
  "Stress test for a 20% market drop",
];

export function MeridianDashboard({ onViewChange, onSignOut }: MeridianDashboardProps) {
  const [range, setRange] = useState<"1M" | "3M" | "6M" | "1Y" | "ALL">("1Y");
  const [aiInput, setAiInput] = useState("");

  return (
    <div className="relative min-h-screen pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-20">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 0%, oklch(0.78 0.13 84 / 0.05) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8"
        >
          <div>
            <div className="flex items-center gap-2 text-[0.62rem] sm:text-[0.7rem] tracking-[0.14rem] sm:tracking-[0.18em] uppercase text-muted-foreground mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-bull animate-pulse-soft" />
              Live · Last sync 14s ago
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Good evening, <span className="text-gold-gradient italic">Alex</span>.
            </h1>
            <p className="text-[0.82rem] sm:text-[0.88rem] text-muted-foreground mt-1">
              Your net worth is up{" "}
              <span className="text-bull font-mono-num">+$12,932 (+1.02%)</span> this week.
            </p>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 self-start sm:self-auto">
            <button
              onClick={onSignOut}
              title="Sign out"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg border border-border/50 bg-background/40 hover:bg-background/70 flex items-center justify-center text-muted-foreground hover:text-bear transition-colors"
              aria-label="Sign out"
            >
              <LogOut className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <button className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg border border-border/50 bg-background/40 hover:bg-background/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <button className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-lg border border-border/50 bg-background/40 hover:bg-background/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </button>
            <button className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg border border-border/50 bg-background/40 hover:bg-background/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bull/[0.08] border border-bull/30">
              <ShieldCheck className="h-3 w-3 text-bull" strokeWidth={1.8} />
              <span className="text-[0.6rem] tracking-[0.12em] uppercase text-bull font-medium">
                In
              </span>
            </div>
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-gradient-to-br from-[oklch(0.78_0.13_84)] to-[oklch(0.62_0.12_65)] flex items-center justify-center text-[oklch(0.14_0.005_250)] font-display text-xs sm:text-sm">
              A
            </div>
          </div>
        </motion.div>

        {/* Metric tiles row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-4 sm:mb-6">
          <MetricTile
            label="Net worth"
            value="$1,284,932"
            delta="+4.2% MTD"
            bull
            icon={Wallet}
          />
          <MetricTile
            label="Liquid"
            value="$284,932"
            delta="+1.8% MTD"
            bull
            icon={Activity}
          />
          <MetricTile
            label="Monthly spend"
            value="$8,060"
            delta="-6.4% vs avg"
            bull
            icon={CreditCard}
          />
          <MetricTile
            label="Risk score"
            value="62 / 100"
            delta="Moderate"
            neutral
            icon={Shield}
          />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Net worth chart — large */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground mb-1.5">
                  Net worth
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-num text-3xl sm:text-4xl text-foreground">
                    $1,284,932
                  </span>
                  <span className="font-mono-num text-[0.86rem] text-bull flex items-center gap-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    +4.21%
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-full bg-background/40 border border-border/40">
                {(["1M", "3M", "6M", "1Y", "ALL"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`px-3 py-1 rounded-full text-[0.72rem] tracking-[0.1em] uppercase transition-colors ${
                      range === r
                        ? "bg-accent/20 text-accent"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[260px] -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NET_WORTH_DATA}>
                  <defs>
                    <linearGradient id="nw-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.13 84)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="oklch(0.78 0.13 84)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="oklch(0.96 0.01 80 / 0.06)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="m"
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
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    width={48}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.17 0.006 250)",
                      border: "1px solid oklch(0.96 0.01 80 / 0.14)",
                      borderRadius: "12px",
                      fontSize: "0.82rem",
                      color: "oklch(0.96 0.01 80)",
                      padding: "8px 12px",
                    }}
                    labelStyle={{ color: "oklch(0.66 0.012 250)" }}
                    formatter={(v: number) => [`$${v.toLocaleString()}`, "Net worth"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="oklch(0.78 0.13 84)"
                    strokeWidth={2}
                    fill="url(#nw-gradient)"
                    dot={false}
                    activeDot={{
                      r: 4,
                      fill: "oklch(0.78 0.13 84)",
                      stroke: "oklch(0.14 0.005 250)",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Allocation pie */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <PieChart className="h-4 w-4 text-accent" />
              <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                Allocation
              </div>
            </div>
            <div className="h-[140px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={ALLOCATION}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={42}
                    outerRadius={62}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {ALLOCATION.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </RePieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="font-mono-num text-2xl">52%</div>
                <div className="text-[0.66rem] tracking-[0.14em] uppercase text-muted-foreground">
                  Equities
                </div>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {ALLOCATION.map((a) => (
                <div key={a.name} className="flex items-center justify-between text-[0.84rem]">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: a.color }}
                    />
                    <span className="text-muted-foreground">{a.name}</span>
                  </div>
                  <span className="font-mono-num text-foreground">{a.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI input bar — full width */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="lg:col-span-3 rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/[0.04] via-card/40 to-cyan/[0.04] p-6"
          >
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-10 w-10 rounded-xl bg-gradient-to-br from-[oklch(0.78_0.13_84/0.2)] to-[oklch(0.78_0.13_84/0.05)] border border-accent/30 items-center justify-center flex-shrink-0">
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[0.7rem] tracking-[0.18em] uppercase text-accent font-medium">
                    Meridian Intelligence
                  </span>
                  <span className="text-[0.66rem] tracking-[0.14em] uppercase text-muted-foreground/70 px-2 py-0.5 rounded-full border border-border/40">
                    Beta
                  </span>
                </div>
                <p className="text-[0.92rem] text-muted-foreground mb-4 leading-relaxed">
                  Ask anything about your money, markets, or risk. Meridian
                  reasons over your real positions and the current market state.
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/60 px-4 py-2.5 focus-within:border-accent/60 transition-colors">
                  <input
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="e.g. How exposed am I to a tech correction?"
                    className="flex-1 bg-transparent text-[0.92rem] placeholder:text-muted-foreground/50 focus:outline-none"
                  />
                  <button className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] text-[oklch(0.14_0.005_250)] px-3 py-1.5 text-[0.74rem] tracking-[0.12em] uppercase font-medium hover:shadow-[0_0_18px_-4px_oklch(0.78_0.13_84_/_0.5)] transition-all">
                    Ask
                    <Send className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {AI_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setAiInput(s)}
                      className="text-[0.78rem] text-muted-foreground hover:text-accent border border-border/40 hover:border-accent/40 rounded-full px-3 py-1 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spending chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-accent" />
                <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                  Spending · Nov
                </div>
              </div>
              <div className="text-[0.78rem] font-mono-num text-foreground">
                $8,060
              </div>
            </div>
            <div className="h-[180px] -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SPENDING}>
                  <CartesianGrid
                    stroke="oklch(0.96 0.01 80 / 0.06)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="cat"
                    stroke="oklch(0.66 0.012 250)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="oklch(0.66 0.012 250)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
                    width={36}
                  />
                  <Tooltip
                    cursor={{ fill: "oklch(0.78 0.13 84 / 0.08)" }}
                    contentStyle={{
                      background: "oklch(0.17 0.006 250)",
                      border: "1px solid oklch(0.96 0.01 80 / 0.14)",
                      borderRadius: "12px",
                      fontSize: "0.78rem",
                      color: "oklch(0.96 0.01 80)",
                      padding: "6px 10px",
                    }}
                    formatter={(v: number) => [`$${v.toLocaleString()}`, "Spend"]}
                  />
                  <Bar
                    dataKey="v"
                    fill="oklch(0.78 0.13 84)"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={28}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Market signal strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan" />
                <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                  Market signals
                </div>
              </div>
              <button
                onClick={() => onViewChange("story")}
                className="text-[0.7rem] tracking-[0.12em] uppercase text-accent hover:text-accent/80 transition-colors"
              >
                Story →
              </button>
            </div>
            <div className="space-y-3">
              {SIGNALS.map((sig) => (
                <div
                  key={sig.label}
                  className="flex items-center justify-between text-[0.86rem]"
                >
                  <div className="text-muted-foreground tracking-[0.1em] uppercase text-[0.72rem]">
                    {sig.label}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-foreground">
                      {sig.value}
                    </span>
                    <span
                      className={`font-mono-num text-[0.78rem] w-16 text-right ${
                        sig.bull ? "text-bull" : "text-bear"
                      } flex items-center justify-end gap-0.5`}
                    >
                      {sig.bull ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {sig.delta.replace(/^[+-]/, "")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recommendations / actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Target className="h-4 w-4 text-accent" />
              <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                Recommendations
              </div>
            </div>
            <div className="space-y-3">
              <RecCard
                icon={Zap}
                color="text-accent"
                title="Rebalance to target"
                body="Trim $4.2K VTI, add $4.2K BND. Restores 50/30/20 target."
                action="Review"
              />
              <RecCard
                icon={AlertTriangle}
                color="text-bear"
                title="Hedge tech exposure"
                body="AAPL + MSFT = 18.4% of equity. Consider QQQ put spread."
                action="Hedge"
              />
              <RecCard
                icon={TrendingUp}
                color="text-bull"
                title="Tax-loss harvest"
                body="$2,180 in unrealized losses available in VTSAX."
                action="Harvest"
              />
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="lg:col-span-2 rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Activity className="h-4 w-4 text-accent" />
              <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                Timeline
              </div>
            </div>
            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/40 via-border to-transparent" />
              <div className="space-y-5">
                {TIMELINE.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                    className="relative pl-7"
                  >
                    <div
                      className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${
                        t.tag === "Anomaly"
                          ? "bg-bear"
                          : t.tag === "Action"
                          ? "bg-accent"
                          : t.tag === "Market"
                          ? "bg-cyan"
                          : "bg-bull"
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[0.84rem] font-medium text-foreground">
                        {t.title}
                      </span>
                      <span
                        className={`text-[0.64rem] tracking-[0.12em] uppercase px-1.5 py-0.5 rounded-full border border-border/40 ${t.tagColor}`}
                      >
                        {t.tag}
                      </span>
                    </div>
                    <p className="text-[0.82rem] text-muted-foreground leading-relaxed">
                      {t.body}
                    </p>
                    <div className="text-[0.68rem] text-muted-foreground/60 mt-1 font-mono-num tracking-wide">
                      {t.time}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Onboarding progress card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54 }}
            className="rounded-2xl border border-border/40 bg-gradient-to-br from-card/60 to-background/30 backdrop-blur-sm p-6 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="h-4 w-4 text-bull" />
              <div className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
                Setup progress
              </div>
            </div>
            <div className="space-y-3 flex-1">
              {[
                { label: "Account created", done: true },
                { label: "Bank linked", done: true },
                { label: "Risk calibrated", done: true },
                { label: "Goals defined", done: false },
                { label: "Beneficiaries added", done: false },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3 text-[0.86rem]">
                  <div
                    className={`h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      s.done
                        ? "bg-bull/15 text-bull"
                        : "border border-border/60 text-muted-foreground/40"
                    }`}
                  >
                    {s.done && <CheckCircle2 className="h-3 w-3" />}
                  </div>
                  <span
                    className={
                      s.done ? "text-foreground" : "text-muted-foreground"
                    }
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => onViewChange("story")}
              className="mt-5 w-full rounded-xl border border-accent/40 bg-accent/[0.06] hover:bg-accent/[0.1] px-4 py-3 text-[0.78rem] tracking-[0.12em] uppercase text-accent transition-colors"
            >
              Complete setup
            </button>
          </motion.div>
        </div>

        {/* Footer mini-mark */}
        <div className="mt-12 flex justify-center">
          <MeridianMark size={20} className="opacity-40" />
        </div>
      </div>
    </div>
  );
}

function MetricTile({
  label,
  value,
  delta,
  bull,
  neutral,
  icon: Icon,
}: {
  label: string;
  value: string;
  delta: string;
  bull?: boolean;
  neutral?: boolean;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-5 group hover:border-border/70 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="text-[0.68rem] tracking-[0.14em] uppercase text-muted-foreground">
          {label}
        </div>
        <Icon className="h-3.5 w-3.5 text-muted-foreground/70" strokeWidth={1.5} />
      </div>
      <div className="font-mono-num text-2xl text-foreground mb-1.5">{value}</div>
      <div
        className={`text-[0.78rem] font-mono-num flex items-center gap-0.5 ${
          neutral ? "text-muted-foreground" : bull ? "text-bull" : "text-bear"
        }`}
      >
        {!neutral && (bull ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />)}
        {delta}
      </div>
    </motion.div>
  );
}

function RecCard({
  icon: Icon,
  color,
  title,
  body,
  action,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  color: string;
  title: string;
  body: string;
  action: string;
}) {
  return (
    <div className="rounded-xl border border-border/40 bg-background/30 p-4 hover:border-border/70 transition-colors">
      <div className="flex items-start gap-3">
        <Icon className={`h-4 w-4 mt-0.5 ${color} flex-shrink-0`} strokeWidth={1.5} />
        <div className="flex-1 min-w-0">
          <div className="text-[0.88rem] font-medium text-foreground mb-1">
            {title}
          </div>
          <div className="text-[0.78rem] text-muted-foreground leading-relaxed">
            {body}
          </div>
        </div>
        <button className="text-[0.7rem] tracking-[0.12em] uppercase text-accent hover:text-accent/80 transition-colors flex-shrink-0">
          {action}
        </button>
      </div>
    </div>
  );
}
