"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  Shield,
  Sparkles,
  Building2,
  LineChart,
  Wallet,
  Target,
  CheckCircle2,
  Link2,
  Loader2,
  ChevronRight,
  X,
  KeyRound,
  Fingerprint,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { MeridianMark } from "./shared/MeridianLogo";
import type { MeridianView } from "./MeridianNav";

interface MeridianOnboardingProps {
  onViewChange: (view: MeridianView) => void;
  onSignIn?: () => void;
}

type StepId = "email" | "password" | "intent" | "connect" | "survey" | "success";

const STEPS: { id: StepId; label: string }[] = [
  { id: "email", label: "Account" },
  { id: "password", label: "Secure" },
  { id: "intent", label: "Intent" },
  { id: "connect", label: "Connect" },
  { id: "survey", label: "Calibrate" },
  { id: "success", label: "Cockpit" },
];

const INTENTS = [
  {
    icon: LineChart,
    title: "Track markets",
    body: "Live signals, positions, and risk on one calm surface.",
  },
  {
    icon: Wallet,
    title: "Manage wealth",
    body: "Net worth, budgets, and allocation across all accounts.",
  },
  {
    icon: Target,
    title: "Plan goals",
    body: "Retirement, big purchases, and family financial trajectories.",
  },
];

const INSTITUTIONS = [
  { name: "Chase", color: "#117ACA", letter: "C", category: "Bank" },
  { name: "Fidelity", color: "#5C9F3E", letter: "F", category: "Brokerage" },
  { name: "Schwab", color: "#00A0DF", letter: "S", category: "Brokerage" },
  { name: "Mercury", color: "#8B5CF6", letter: "M", category: "Bank" },
  { name: "Coinbase", color: "#0052FF", letter: "C", category: "Crypto" },
  { name: "Wise", color: "#9FE870", letter: "W", category: "FX" },
  { name: "Apple Card", color: "#A0A0A0", letter: "A", category: "Credit" },
  { name: "Amex", color: "#006FCF", letter: "A", category: "Credit" },
];

type LinkPhase = "credentials" | "mfa" | "connecting" | "done";

export function MeridianOnboarding({ onViewChange, onSignIn }: MeridianOnboardingProps) {
  const [step, setStep] = useState<StepId>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [intent, setIntent] = useState<string | null>(null);
  const [connected, setConnected] = useState<
    { name: string; color: string; letter: string; category: string }[]
  >([]);
  const [linking, setLinking] = useState<{
    name: string;
    color: string;
    letter: string;
    category: string;
  } | null>(null);
  const [linkPhase, setLinkPhase] = useState<LinkPhase>("credentials");
  const [linkCreds, setLinkCreds] = useState({ username: "", password: "" });
  const [mfaCode, setMfaCode] = useState(["", "", "", "", "", ""]);
  const [linkError, setLinkError] = useState("");
  const [survey, setSurvey] = useState({
    income: "",
    risk: 50,
    horizon: "",
    hearAbout: "",
  });

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  const passwordStrength = computePasswordStrength(password);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (linking) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [linking]);

  const openLinkModal = (inst: (typeof INSTITUTIONS)[number]) => {
    if (connected.some((c) => c.name === inst.name) || linking) return;
    setLinking(inst);
    setLinkPhase("credentials");
    setLinkCreds({ username: "", password: "" });
    setMfaCode(["", "", "", "", "", ""]);
    setLinkError("");
  };

  const closeLinkModal = () => {
    if (linkPhase === "connecting") return; // can't cancel mid-connect
    setLinking(null);
    setLinkPhase("credentials");
  };

  const submitCredentials = () => {
    if (!linkCreds.username || !linkCreds.password) {
      setLinkError("Please enter your username and password.");
      return;
    }
    setLinkError("");
    setLinkPhase("mfa");
  };

  const handleMfaChange = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...mfaCode];
    next[idx] = val;
    setMfaCode(next);
    if (val && idx < 5) {
      const nextInput = document.getElementById(`mfa-${idx + 1}`);
      nextInput?.focus();
    }
  };

  const submitMfa = () => {
    if (mfaCode.some((d) => !d)) {
      setLinkError("Please enter the full 6-digit code.");
      return;
    }
    setLinkError("");
    setLinkPhase("connecting");
    setTimeout(() => {
      if (linking) {
        setConnected([...connected, linking]);
        setLinkPhase("done");
        setTimeout(() => {
          setLinking(null);
          setLinkPhase("credentials");
        }, 1400);
      }
    }, 2000);
  };

  const canContinue =
    (step === "email" && email.includes("@")) ||
    (step === "password" && passwordStrength.score >= 2) ||
    (step === "intent" && intent !== null) ||
    (step === "connect" && connected.length >= 1) ||
    step === "survey" ||
    step === "success";

  const next = () => {
    const i = STEPS.findIndex((s) => s.id === step);
    if (i < STEPS.length - 1) setStep(STEPS[i + 1].id);
  };
  const back = () => {
    const i = STEPS.findIndex((s) => s.id === step);
    if (i > 0) setStep(STEPS[i - 1].id);
  };

  return (
    <div className="relative min-h-screen pt-14 sm:pt-20 lg:pt-24 pb-16 grain">
      {/* Background wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, oklch(0.78 0.13 84 / 0.08) 0%, transparent 60%), radial-gradient(60% 50% at 100% 100%, oklch(0.78 0.13 200 / 0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="flex justify-center mb-4 sm:mb-5">
            <MeridianMark size={28} />
          </div>
          <div className="text-[0.65rem] sm:text-[0.7rem] tracking-[0.18rem] sm:tracking-[0.2em] uppercase text-muted-foreground mb-2 sm:mb-3">
            Meridian · Onboarding
          </div>
          <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl tracking-tight text-balance px-2">
            Begin your{" "}
            <span className="text-gold-gradient italic">analysis</span>.
          </h1>
        </motion.div>

        {/* Progress */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between mb-3 px-0.5">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => i < stepIndex && setStep(s.id)}
                disabled={i >= stepIndex}
                className={`text-[0.6rem] sm:text-[0.7rem] tracking-[0.1rem] sm:tracking-[0.14em] uppercase transition-colors ${
                  i === stepIndex
                    ? "text-accent"
                    : i < stepIndex
                    ? "text-foreground/80 hover:text-foreground cursor-pointer"
                    : "text-muted-foreground/50"
                }`}
              >
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{i + 1}</span>
              </button>
            ))}
          </div>
          <div className="h-px bg-border/40 relative overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[oklch(0.78_0.13_84/0.4)] via-[oklch(0.78_0.13_84)] to-[oklch(0.62_0.12_65)]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Step content */}
        <div className="rounded-2xl sm:rounded-3xl border border-border/40 glass overflow-hidden">
          <AnimatePresence mode="wait">
            {/* === STEP: EMAIL === */}
            {step === "email" && (
              <StepShell key="email">
                <StepHeading
                  eyebrow="Step 01 · Account"
                  title="What email should we know you by?"
                  sub="We use this only to sign you in and send important account alerts. No marketing noise, ever."
                />
                {onSignIn && (
                  <button type="button" onClick={onSignIn}
                    className="mt-5 rounded-xl border border-border px-4 py-3 text-sm font-semibold hover:bg-accent/10">
                    Explore demo dashboard
                  </button>
                )}
                <div className="mt-6 sm:mt-8 space-y-5">
                  <div className="relative">
                    <Mail className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl bg-background/60 border border-border/60 pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 text-sm sm:text-base font-mono-num placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:bg-background/80 transition-all"
                      autoFocus
                    />
                  </div>
                  <label className="flex items-start gap-3 text-[0.82rem] sm:text-[0.86rem] text-muted-foreground leading-relaxed">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-0.5 h-4 w-4 accent-[oklch(0.78_0.13_84)] flex-shrink-0"
                    />
                    <span>
                      I agree to Meridian&apos;s{" "}
                      <span className="text-accent underline-offset-2 hover:underline cursor-pointer">
                        Terms
                      </span>{" "}
                      and{" "}
                      <span className="text-accent underline-offset-2 hover:underline cursor-pointer">
                        Privacy Policy
                      </span>
                      . Bank-grade encryption. Tokenized credentials. Zero data resale.
                    </span>
                  </label>
                </div>
              </StepShell>
            )}

            {/* === STEP: PASSWORD === */}
            {step === "password" && (
              <StepShell key="password">
                <StepHeading
                  eyebrow="Step 02 · Secure"
                  title="Choose a passphrase with weight."
                  sub="Strong passwords are the first line of defense. Aim for length over complexity."
                />
                <div className="mt-6 sm:mt-8 space-y-5">
                  <div className="relative">
                    <Lock className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 12 characters"
                      className="w-full rounded-xl bg-background/60 border border-border/60 pl-10 sm:pl-11 pr-11 sm:pr-12 py-3 sm:py-3.5 text-sm sm:text-base font-mono-num placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:bg-background/80 transition-all"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showPw ? "Hide password" : "Show password"}
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {/* Strength meter */}
                  <div>
                    <div className="flex items-center justify-between mb-2 text-[0.68rem] sm:text-[0.72rem] tracking-[0.1rem] sm:tracking-[0.12em] uppercase">
                      <span className="text-muted-foreground">Strength</span>
                      <span
                        className={
                          passwordStrength.score >= 3
                            ? "text-bull"
                            : passwordStrength.score === 2
                            ? "text-accent"
                            : "text-bear"
                        }
                      >
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="h-1 flex-1 rounded-full overflow-hidden bg-muted"
                        >
                          <motion.div
                            initial={false}
                            animate={{
                              width:
                                i < passwordStrength.score ? "100%" : "0%",
                              backgroundColor:
                                passwordStrength.score >= 3
                                  ? "oklch(0.72 0.16 152)"
                                  : passwordStrength.score === 2
                                  ? "oklch(0.78 0.13 84)"
                                  : "oklch(0.62 0.21 25)",
                            }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-[0.76rem] sm:text-[0.78rem]">
                    {[
                      { label: "12+ characters", ok: password.length >= 12 },
                      { label: "Mix of case", ok: /[A-Z]/.test(password) && /[a-z]/.test(password) },
                      { label: "Number or symbol", ok: /[\d\W_]/.test(password) },
                      { label: "No common patterns", ok: !/(password|12345|qwerty)/i.test(password) },
                    ].map((req) => (
                      <div
                        key={req.label}
                        className={`flex items-center gap-2 transition-colors ${
                          req.ok ? "text-bull" : "text-muted-foreground"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" />
                        {req.label}
                      </div>
                    ))}
                  </div>
                </div>
              </StepShell>
            )}

            {/* === STEP: INTENT === */}
            {step === "intent" && (
              <StepShell key="intent">
                <StepHeading
                  eyebrow="Step 03 · Intent"
                  title="What brings you to Meridian?"
                  sub="We tailor your dashboard, signal priorities, and AI narrative based on this. Adjust anytime."
                />
                <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {INTENTS.map((opt) => {
                    const active = intent === opt.title;
                    return (
                      <button
                        key={opt.title}
                        onClick={() => setIntent(opt.title)}
                        className={`text-left p-5 sm:p-6 rounded-xl sm:rounded-2xl border transition-all duration-300 ${
                          active
                            ? "border-accent/60 bg-accent/[0.06] shadow-[0_0_28px_-8px_oklch(0.78_0.13_84_/_0.4)]"
                            : "border-border/50 bg-background/30 hover:border-border hover:bg-background/50"
                        }`}
                      >
                        <opt.icon
                          className={`h-5 w-5 mb-3 sm:mb-4 ${
                            active ? "text-accent" : "text-muted-foreground"
                          }`}
                          strokeWidth={1.5}
                        />
                        <div className="font-display text-lg sm:text-xl mb-2">{opt.title}</div>
                        <div className="text-[0.82rem] sm:text-[0.86rem] text-muted-foreground leading-relaxed">
                          {opt.body}
                        </div>
                        {active && (
                          <CheckCircle2 className="h-4 w-4 text-accent mt-3 sm:mt-4" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </StepShell>
            )}

            {/* === STEP: CONNECT === */}
            {step === "connect" && (
              <StepShell key="connect">
                <StepHeading
                  eyebrow="Step 04 · Connect"
                  title="Link your financial world."
                  sub="Meridian uses tokenized connections — we never see or store your credentials. Add as many or as few as you like."
                />

                {/* Trust banner */}
                <div className="mt-6 sm:mt-8 flex items-start gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-bull/[0.06] via-card/40 to-transparent border border-bull/20">
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-bull flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div className="text-[0.78rem] sm:text-[0.86rem] text-muted-foreground leading-relaxed">
                    <span className="text-foreground font-medium">Tokenized by design.</span>{" "}
                    Your credentials are exchanged directly with the institution&apos;s OAuth
                    endpoint. Meridian receives only a read-only access token — never your
                    password, never your security questions.
                  </div>
                </div>

                {/* Institution grid */}
                <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                  {INSTITUTIONS.map((inst) => {
                    const isLinked = connected.some((c) => c.name === inst.name);
                    const isLinking = linking?.name === inst.name;
                    return (
                      <button
                        key={inst.name}
                        onClick={() => openLinkModal(inst)}
                        disabled={isLinked || linking !== null}
                        className={`relative p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border flex flex-col items-center gap-2 sm:gap-3 transition-all duration-300 ${
                          isLinked
                            ? "border-bull/40 bg-bull/[0.06]"
                            : isLinking
                            ? "border-accent/50 bg-accent/[0.04]"
                            : "border-border/50 bg-background/30 hover:border-border hover:bg-background/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        }`}
                      >
                        <div
                          className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl flex items-center justify-center font-display text-base sm:text-lg"
                          style={{
                            background: `${inst.color}25`,
                            color: inst.color,
                            border: `1px solid ${inst.color}50`,
                          }}
                        >
                          {inst.letter}
                        </div>
                        <div className="text-center">
                          <div className="text-[0.8rem] sm:text-[0.86rem] font-medium leading-tight">{inst.name}</div>
                          <div className="text-[0.62rem] sm:text-[0.66rem] text-muted-foreground tracking-wide uppercase mt-0.5">
                            {inst.category}
                          </div>
                        </div>
                        {isLinked && (
                          <div className="flex items-center gap-1 text-[0.62rem] sm:text-[0.7rem] text-bull">
                            <CheckCircle2 className="h-3 w-3" /> Linked
                          </div>
                        )}
                        {isLinking && (
                          <div className="flex items-center gap-1 text-[0.62rem] sm:text-[0.7rem] text-accent">
                            <Loader2 className="h-3 w-3 animate-spin" /> Linking…
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Connected accounts panel */}
                {connected.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 sm:mt-6 rounded-xl sm:rounded-2xl border border-border/40 bg-background/40 overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 py-3 border-b border-border/40 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Link2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" />
                        <span className="text-[0.72rem] sm:text-[0.78rem] tracking-[0.12em] uppercase text-muted-foreground">
                          Connected · {connected.length}
                        </span>
                      </div>
                      <span className="text-[0.66rem] sm:text-[0.7rem] text-bull flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-bull animate-pulse-soft" />
                        Syncing
                      </span>
                    </div>
                    <div className="divide-y divide-border/30">
                      {connected.map((c) => (
                        <div
                          key={c.name}
                          className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="h-8 w-8 rounded-lg flex items-center justify-center font-display text-sm flex-shrink-0"
                              style={{
                                background: `${c.color}25`,
                                color: c.color,
                                border: `1px solid ${c.color}50`,
                              }}
                            >
                              {c.letter}
                            </div>
                            <div className="min-w-0">
                              <div className="text-[0.86rem] font-medium truncate">{c.name}</div>
                              <div className="text-[0.66rem] text-muted-foreground tracking-wide uppercase">
                                {c.category} · Read-only token
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[0.66rem] sm:text-[0.7rem] text-muted-foreground font-mono-num hidden sm:inline">
                              ••••{Math.floor(1000 + Math.random() * 9000)}
                            </span>
                            <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-bull" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </StepShell>
            )}

            {/* === STEP: SURVEY === */}
            {step === "survey" && (
              <StepShell key="survey">
                <StepHeading
                  eyebrow="Step 05 · Calibrate"
                  title="A few questions to calibrate your cockpit."
                  sub="Your answers shape initial recommendations, risk models, and which signals get surfaced first."
                />
                <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-7">
                  <div>
                    <label className="block text-[0.7rem] sm:text-[0.74rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground mb-2.5 sm:mb-3">
                      Approximate annual income
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                      {["< $50k", "$50k – $150k", "$150k – $400k", "$400k +"].map(
                        (opt) => (
                          <button
                            key={opt}
                            onClick={() => setSurvey({ ...survey, income: opt })}
                            className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border text-[0.8rem] sm:text-[0.86rem] transition-all ${
                              survey.income === opt
                                ? "border-accent/60 bg-accent/[0.06] text-foreground"
                                : "border-border/40 bg-background/30 text-muted-foreground hover:text-foreground hover:border-border"
                            }`}
                          >
                            {opt}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2.5 sm:mb-3">
                      <label className="text-[0.7rem] sm:text-[0.74rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground">
                        Risk tolerance
                      </label>
                      <span className="font-mono-num text-[0.82rem] sm:text-[0.86rem] text-accent">
                        {survey.risk} / 100
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={survey.risk}
                      onChange={(e) =>
                        setSurvey({ ...survey, risk: Number(e.target.value) })
                      }
                      className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-muted accent-[oklch(0.78_0.13_84)]"
                    />
                    <div className="flex justify-between text-[0.62rem] sm:text-[0.7rem] text-muted-foreground/60 mt-2 tracking-[0.08rem] sm:tracking-[0.1em] uppercase">
                      <span>Conservative</span>
                      <span className="hidden sm:inline">Balanced</span>
                      <span>Aggressive</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[0.7rem] sm:text-[0.74rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground mb-2.5 sm:mb-3">
                      Investment horizon
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                      {["1-3 yrs", "3-7 yrs", "7-15 yrs", "15+ yrs"].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setSurvey({ ...survey, horizon: opt })}
                          className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border text-[0.8rem] sm:text-[0.86rem] transition-all ${
                            survey.horizon === opt
                              ? "border-accent/60 bg-accent/[0.06] text-foreground"
                              : "border-border/40 bg-background/30 text-muted-foreground hover:text-foreground hover:border-border"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[0.7rem] sm:text-[0.74rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground mb-2.5 sm:mb-3">
                      How did you hear about Meridian?
                    </label>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      {["Referral", "Twitter / X", "Press", "Friend", "Search", "Other"].map(
                        (opt) => (
                          <button
                            key={opt}
                            onClick={() => setSurvey({ ...survey, hearAbout: opt })}
                            className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border text-[0.76rem] sm:text-[0.82rem] transition-all ${
                              survey.hearAbout === opt
                                ? "border-accent/60 bg-accent/[0.06] text-foreground"
                                : "border-border/40 bg-background/30 text-muted-foreground hover:text-foreground hover:border-border"
                            }`}
                          >
                            {opt}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </StepShell>
            )}

            {/* === STEP: SUCCESS === */}
            {step === "success" && (
              <StepShell key="success">
                <div className="text-center py-4 sm:py-6">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative inline-flex items-center justify-center mb-6 sm:mb-8"
                  >
                    <div className="absolute inset-0 rounded-full bg-bull/20 blur-2xl animate-pulse-soft" />
                    <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-br from-[oklch(0.72_0.16_152/0.2)] to-[oklch(0.72_0.16_152/0.05)] border border-bull/30 flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-bull" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                  <div className="text-[0.65rem] sm:text-[0.7rem] tracking-[0.16rem] sm:tracking-[0.2em] uppercase text-bull mb-2 sm:mb-3">
                    Calibration complete
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4 text-balance px-2">
                    Your cockpit is{" "}
                    <span className="text-gold-gradient italic">ready</span>.
                  </h2>
                  <p className="max-w-lg mx-auto text-[0.86rem] sm:text-[0.92rem] text-muted-foreground leading-relaxed mb-8 sm:mb-10 px-2">
                    We&apos;ve synced your accounts, calibrated your risk model,
                    and queued your first market briefing. Step inside.
                  </p>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-md mx-auto mb-8 sm:mb-10">
                    <SuccessStat label="Accounts" value={String(connected.length)} />
                    <SuccessStat label="Risk score" value={String(survey.risk)} />
                    <SuccessStat label="Intent" value={intent ?? "—"} truncate />
                  </div>

                  <button
                    onClick={() => onSignIn?.()}
                    className="group inline-flex items-center gap-2 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-[0.76rem] sm:text-[0.82rem] tracking-[0.12rem] sm:tracking-[0.14em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all duration-500 hover:shadow-[0_0_40px_-8px_oklch(0.78_0.13_84_/_0.6)] hover:scale-[1.02]"
                  >
                    Enter the cockpit
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </StepShell>
            )}
          </AnimatePresence>

          {/* Footer nav */}
          {step !== "success" && (
            <div className="flex items-center justify-between px-4 sm:px-7 lg:px-10 py-4 sm:py-5 border-t border-border/40 bg-background/30">
              <button
                onClick={back}
                disabled={stepIndex === 0}
                className={`inline-flex items-center gap-1.5 sm:gap-2 text-[0.72rem] sm:text-[0.78rem] tracking-[0.1rem] sm:tracking-[0.14em] uppercase transition-colors ${
                  stepIndex === 0
                    ? "text-muted-foreground/30 cursor-not-allowed"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <div className="text-[0.7rem] sm:text-[0.74rem] font-mono-num text-muted-foreground">
                {String(stepIndex + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              </div>
              <button
                onClick={next}
                disabled={!canContinue}
                className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-[0.72rem] sm:text-[0.78rem] tracking-[0.1rem] sm:tracking-[0.14em] uppercase font-medium transition-all ${
                  canContinue
                    ? "text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] hover:shadow-[0_0_24px_-8px_oklch(0.78_0.13_84_/_0.6)]"
                    : "text-muted-foreground/40 bg-muted/40 cursor-not-allowed"
                }`}
              >
                <span className="hidden sm:inline">Continue</span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Trust microcopy */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-[0.66rem] sm:text-[0.74rem] text-muted-foreground/70">
          <span className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-accent" /> 256-bit encryption
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-accent" /> SOC 2 Type II
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> Zero data resale
          </span>
        </div>
      </div>

      {/* === CREDENTIALS MODAL === */}
      <AnimatePresence>
        {linking && (
          <CredentialsModal
            institution={linking}
            phase={linkPhase}
            creds={linkCreds}
            setCreds={setLinkCreds}
            mfaCode={mfaCode}
            onMfaChange={handleMfaChange}
            onSubmitCreds={submitCredentials}
            onSubmitMfa={submitMfa}
            onClose={closeLinkModal}
            error={linkError}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function StepShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="p-4 sm:p-7 lg:p-10"
    >
      {children}
    </motion.div>
  );
}

function StepHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <div>
      <div className="text-[0.65rem] sm:text-[0.7rem] tracking-[0.14rem] sm:tracking-[0.18em] uppercase text-accent mb-3 sm:mb-4">
        {eyebrow}
      </div>
      <h2 className="font-display text-xl sm:text-2xl lg:text-4xl tracking-tight mb-2 sm:mb-3 text-balance">
        {title}
      </h2>
      <p className="text-[0.84rem] sm:text-[0.92rem] text-muted-foreground leading-relaxed max-w-xl">
        {sub}
      </p>
    </div>
  );
}

function SuccessStat({
  label,
  value,
  truncate,
}: {
  label: string;
  value: string;
  truncate?: boolean;
}) {
  return (
    <div className="rounded-lg sm:rounded-xl border border-border/40 bg-background/30 p-3 sm:p-4">
      <div className="text-[0.6rem] sm:text-[0.66rem] tracking-[0.1rem] sm:tracking-[0.14em] uppercase text-muted-foreground mb-1 sm:mb-1.5">
        {label}
      </div>
      <div
        className={`font-mono-num text-base sm:text-lg ${truncate ? "truncate" : ""}`}
        title={value}
      >
        {value}
      </div>
    </div>
  );
}

/* ====== Credentials Modal (Plaid-style) ====== */

interface CredentialsModalProps {
  institution: {
    name: string;
    color: string;
    letter: string;
    category: string;
  };
  phase: LinkPhase;
  creds: { username: string; password: string };
  setCreds: (c: { username: string; password: string }) => void;
  mfaCode: string[];
  onMfaChange: (idx: number, val: string) => void;
  onSubmitCreds: () => void;
  onSubmitMfa: () => void;
  onClose: () => void;
  error: string;
}

function CredentialsModal({
  institution,
  phase,
  creds,
  setCreds,
  mfaCode,
  onMfaChange,
  onSubmitCreds,
  onSubmitMfa,
  onClose,
  error,
}: CredentialsModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/70 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full sm:max-w-md max-h-[92vh] overflow-y-auto scroll-elegant rounded-t-3xl sm:rounded-3xl glass-strong border border-border/60 shadow-2xl"
      >
        {/* Drag handle (mobile) */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="h-1 w-10 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-5 border-b border-border/40">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl flex items-center justify-center font-display text-lg flex-shrink-0"
                style={{
                  background: `${institution.color}25`,
                  color: institution.color,
                  border: `1px solid ${institution.color}50`,
                }}
              >
                {institution.letter}
              </div>
              <div className="min-w-0">
                <div className="text-[0.66rem] tracking-[0.14em] uppercase text-muted-foreground">
                  Connecting to
                </div>
                <div className="font-display text-lg sm:text-xl truncate">{institution.name}</div>
              </div>
            </div>
            {phase !== "connecting" && (
              <button
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground p-1 -mr-1 flex-shrink-0"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Security badge */}
          <div className="mt-4 flex items-center gap-2 text-[0.66rem] sm:text-[0.7rem] text-bull">
            <Shield className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="tracking-wide">
              Secured by Meridian · 256-bit TLS · Tokenized
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <AnimatePresence mode="wait">
            {/* === CREDENTIALS PHASE === */}
            {phase === "credentials" && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-4 sm:mb-5">
                  <div className="text-[0.86rem] sm:text-[0.92rem] text-foreground mb-1.5">
                    Enter your {institution.name} credentials
                  </div>
                  <div className="text-[0.78rem] text-muted-foreground leading-relaxed">
                    These are sent directly to {institution.name} via their secure
                    OAuth endpoint. Meridian never sees or stores them.
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-[0.66rem] sm:text-[0.7rem] tracking-[0.12em] uppercase text-muted-foreground mb-1.5 sm:mb-2">
                      Username
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
                      <input
                        type="text"
                        value={creds.username}
                        onChange={(e) => setCreds({ ...creds, username: e.target.value })}
                        placeholder="your.username"
                        className="w-full rounded-lg sm:rounded-xl bg-background/60 border border-border/60 pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 text-sm font-mono-num placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:bg-background/80 transition-all"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[0.66rem] sm:text-[0.7rem] tracking-[0.12em] uppercase text-muted-foreground mb-1.5 sm:mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
                      <input
                        type="password"
                        value={creds.password}
                        onChange={(e) => setCreds({ ...creds, password: e.target.value })}
                        placeholder="••••••••••••"
                        className="w-full rounded-lg sm:rounded-xl bg-background/60 border border-border/60 pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 text-sm font-mono-num placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:bg-background/80 transition-all"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") onSubmitCreds();
                        }}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 text-[0.78rem] text-bear">
                      <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    onClick={onSubmitCreds}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-xl px-4 py-2.5 sm:py-3 text-[0.78rem] sm:text-[0.82rem] tracking-[0.12em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all hover:shadow-[0_0_24px_-8px_oklch(0.78_0.13_84_/_0.6)]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Securely connect
                  </button>

                  <div className="pt-2 text-center">
                    <button className="text-[0.72rem] text-muted-foreground hover:text-accent transition-colors">
                      Forgot username?
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* === MFA PHASE === */}
            {phase === "mfa" && (
              <motion.div
                key="mfa"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-5 sm:mb-6 text-center">
                  <div className="inline-flex h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-cyan/[0.08] border border-cyan/30 items-center justify-center mb-3 sm:mb-4">
                    <Fingerprint className="h-5 w-5 sm:h-6 sm:w-6 text-cyan" strokeWidth={1.5} />
                  </div>
                  <div className="text-[0.92rem] sm:text-[1rem] text-foreground mb-1.5">
                    Verify it&apos;s you
                  </div>
                  <div className="text-[0.78rem] text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    {institution.name} sent a 6-digit code to your registered phone
                    number. Enter it below to continue.
                  </div>
                </div>

                <div className="flex justify-center gap-1.5 sm:gap-2 mb-5">
                  {mfaCode.map((d, i) => (
                    <input
                      key={i}
                      id={`mfa-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={d}
                      onChange={(e) => onMfaChange(i, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !d && i > 0) {
                          document.getElementById(`mfa-${i - 1}`)?.focus();
                        }
                        if (e.key === "Enter") onSubmitMfa();
                      }}
                      className="w-9 h-12 sm:w-11 sm:h-14 rounded-lg sm:rounded-xl bg-background/60 border border-border/60 text-center font-mono-num text-xl sm:text-2xl text-foreground focus:outline-none focus:border-accent/60 focus:bg-background/80 transition-all"
                    />
                  ))}
                </div>

                {error && (
                  <div className="flex items-start gap-2 text-[0.78rem] text-bear mb-4">
                    <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  onClick={onSubmitMfa}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-xl px-4 py-2.5 sm:py-3 text-[0.78rem] sm:text-[0.82rem] tracking-[0.12em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all hover:shadow-[0_0_24px_-8px_oklch(0.78_0.13_84_/_0.6)]"
                >
                  <Fingerprint className="h-3.5 w-3.5" />
                  Verify &amp; connect
                </button>

                <div className="pt-3 text-center">
                  <button className="text-[0.72rem] text-muted-foreground hover:text-accent transition-colors">
                    Resend code
                  </button>
                </div>
              </motion.div>
            )}

            {/* === CONNECTING PHASE === */}
            {phase === "connecting" && (
              <motion.div
                key="connecting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="py-8 sm:py-10 text-center"
              >
                <div className="relative inline-flex items-center justify-center mb-5 sm:mb-6">
                  <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl animate-pulse-soft" />
                  <Loader2 className="relative h-10 w-10 sm:h-12 sm:w-12 text-accent animate-spin" />
                </div>
                <div className="text-[0.92rem] sm:text-[1rem] text-foreground mb-1.5">
                  Establishing secure connection…
                </div>
                <div className="text-[0.78rem] text-muted-foreground leading-relaxed">
                  Exchanging credentials with {institution.name}
                  <br />
                  Issuing read-only access token
                </div>
                <div className="mt-5 sm:mt-6 flex flex-col gap-2 max-w-xs mx-auto">
                  {[
                    { label: "TLS handshake", done: true },
                    { label: "Credential exchange", done: true },
                    { label: "Token issued", done: false },
                    { label: "Account sync", done: false },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between text-[0.74rem] sm:text-[0.78rem] py-1.5"
                    >
                      <span className="text-muted-foreground">{s.label}</span>
                      {s.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-bull" />
                      ) : (
                        <Loader2 className="h-3.5 w-3.5 text-accent animate-spin" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* === DONE PHASE === */}
            {phase === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="py-8 sm:py-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative inline-flex items-center justify-center mb-4 sm:mb-5"
                >
                  <div className="absolute inset-0 rounded-full bg-bull/20 blur-2xl" />
                  <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-gradient-to-br from-[oklch(0.72_0.16_152/0.2)] to-[oklch(0.72_0.16_152/0.05)] border border-bull/30 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7 text-bull" strokeWidth={1.5} />
                  </div>
                </motion.div>
                <div className="text-[1rem] sm:text-[1.1rem] text-foreground mb-1.5 font-display">
                  {institution.name} connected
                </div>
                <div className="text-[0.78rem] text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  Read-only access token issued. We&apos;re now syncing your
                  balances and recent transactions.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer disclaimer (only on creds/mfa) */}
        {(phase === "credentials" || phase === "mfa") && (
          <div className="px-5 sm:px-6 py-3 sm:py-4 border-t border-border/40 bg-background/30">
            <div className="text-[0.66rem] sm:text-[0.7rem] text-muted-foreground/70 leading-relaxed text-center">
              By connecting, you authorize Meridian to retrieve read-only account
              data via {institution.name}&apos;s API. You can revoke access
              anytime in Settings.
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function computePasswordStrength(pw: string): { score: 0 | 1 | 2 | 3 | 4; label: string } {
  if (!pw) return { score: 0, label: "—" };
  let s = 0;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/[\d\W_]/.test(pw)) s++;
  if (pw.length >= 16 && !/(password|12345|qwerty)/i.test(pw)) s++;
  const labels = ["—", "Weak", "Fair", "Strong", "Excellent"];
  return { score: Math.min(s, 4) as 0 | 1 | 2 | 3 | 4, label: labels[Math.min(s, 4)] };
}
