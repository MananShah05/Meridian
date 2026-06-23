"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Lock, LogOut, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { MeridianLogo } from "./shared/MeridianLogo";

export type MeridianView = "hero" | "onboarding" | "dashboard" | "story";

interface MeridianNavProps {
  view: MeridianView;
  onViewChange: (view: MeridianView) => void;
  signedIn?: boolean;
  onSignOut?: () => void;
}

const NAV_ITEMS: { id: MeridianView; label: string; sublabel: string; gated?: boolean }[] = [
  { id: "hero", label: "Overview", sublabel: "The brand" },
  { id: "onboarding", label: "Onboarding", sublabel: "Begin the flow" },
  { id: "dashboard", label: "Dashboard", sublabel: "Your cockpit", gated: true },
  { id: "story", label: "Story Mode", sublabel: "Markets, narrated" },
];

export function MeridianNav({
  view,
  onViewChange,
  signedIn = false,
  onSignOut,
}: MeridianNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNav = (id: MeridianView) => {
    onViewChange(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav" : "glass-nav-top"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 sm:h-16 lg:h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
            <button
              onClick={() => handleNav("hero")}
              className="group flex items-center flex-shrink-0"
              aria-label="Meridian home"
            >
              <MeridianLogo size={24} />
            </button>

            {/* Desktop nav — visible lg+ */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const active = view === item.id;
                const isLocked = item.gated && !signedIn;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    title={
                      isLocked
                        ? "Sign in to access your dashboard"
                        : item.label
                    }
                    className={`relative px-3 xl:px-4 py-2 rounded-md text-[0.78rem] xl:text-[0.82rem] tracking-[0.1em] xl:tracking-[0.12em] uppercase transition-colors duration-300 inline-flex items-center gap-1.5 ${
                      active
                        ? "text-foreground"
                        : isLocked
                        ? "text-muted-foreground/60 hover:text-muted-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {isLocked && <Lock className="h-3 w-3 opacity-70" strokeWidth={2} />}
                    {active && !isLocked && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[oklch(0.78_0.13_84)] to-transparent"
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop right cluster */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              {signedIn ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bull/[0.08] border border-bull/30">
                    <ShieldCheck className="h-3.5 w-3.5 text-bull" strokeWidth={1.8} />
                    <span className="text-[0.7rem] tracking-[0.14em] uppercase text-bull font-medium">
                      Signed in
                    </span>
                  </div>
                  <button
                    onClick={onSignOut}
                    className="inline-flex items-center gap-1.5 text-[0.76rem] tracking-[0.14em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleNav("onboarding")}
                    className="text-[0.76rem] tracking-[0.14em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => handleNav("onboarding")}
                    className="group relative inline-flex items-center gap-2 rounded-full px-4 xl:px-5 py-2 xl:py-2.5 text-[0.74rem] xl:text-[0.78rem] tracking-[0.12em] xl:tracking-[0.14em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all duration-300 hover:shadow-[0_0_32px_-8px_oklch(0.78_0.13_84_/_0.55)]"
                  >
                    Start Analysis
                    <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </>
              )}
            </div>

            {/* Mobile/tablet right cluster — compact CTA + menu */}
            <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
              {signedIn ? (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bull/[0.08] border border-bull/30">
                  <ShieldCheck className="h-3 w-3 text-bull" strokeWidth={1.8} />
                  <span className="text-[0.6rem] tracking-[0.12em] uppercase text-bull font-medium">
                    In
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => handleNav("onboarding")}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-[0.68rem] sm:text-[0.72rem] tracking-[0.12em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)] transition-all"
                >
                  Start
                  <ChevronRight className="h-3 w-3" />
                </button>
              )}
              <button
                className="p-2 -mr-1 text-foreground"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/tablet drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setMobileOpen(false)}
                className="lg:hidden fixed inset-0 top-14 sm:top-16 z-40 bg-background/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden overflow-hidden glass-nav border-t border-border/40 relative z-50"
              >
                <div className="px-4 sm:px-6 py-5 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto scroll-elegant">
                  {NAV_ITEMS.map((item) => {
                    const active = view === item.id;
                    const isLocked = item.gated && !signedIn;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNav(item.id)}
                        className={`flex items-center justify-between w-full px-4 py-3.5 rounded-lg transition-colors ${
                          active
                            ? "bg-accent/10 text-foreground"
                            : isLocked
                            ? "text-muted-foreground/60 hover:bg-muted/30"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                        }`}
                      >
                        <div className="text-left flex items-center gap-2.5">
                          <div>
                            <div className="text-[0.95rem] font-medium flex items-center gap-1.5">
                              {item.label}
                              {isLocked && (
                                <Lock className="h-3 w-3 opacity-70" strokeWidth={2} />
                              )}
                            </div>
                            <div className="text-[0.72rem] text-muted-foreground mt-0.5">
                              {isLocked ? "Sign in to unlock" : item.sublabel}
                            </div>
                          </div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${
                            active ? "text-accent" : ""
                          }`}
                        />
                      </button>
                    );
                  })}

                  {/* Divider */}
                  <div className="my-3 hairline" />

                  {signedIn ? (
                    <button
                      onClick={() => {
                        onSignOut?.();
                        setMobileOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.8rem] tracking-[0.14em] uppercase font-medium text-foreground border border-border/60 bg-background/40 transition-colors hover:bg-background/70"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  ) : (
                    <button
                      onClick={() => handleNav("onboarding")}
                      className="mt-3 w-full rounded-full px-5 py-3.5 text-[0.8rem] tracking-[0.14em] uppercase font-medium text-[oklch(0.14_0.005_250)] bg-gradient-to-br from-[oklch(0.92_0.10_95)] via-[oklch(0.82_0.13_84)] to-[oklch(0.62_0.12_65)]"
                    >
                      Start Analysis
                    </button>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
