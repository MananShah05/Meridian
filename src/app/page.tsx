"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MeridianNav, type MeridianView } from "@/components/meridian/MeridianNav";
import { MeridianHero } from "@/components/meridian/MeridianHero";
import { MeridianOnboarding } from "@/components/meridian/MeridianOnboarding";
import { MeridianDashboard } from "@/components/meridian/MeridianDashboard";
import { MeridianStory } from "@/components/meridian/MeridianStory";

const VALID_VIEWS: MeridianView[] = ["hero", "onboarding", "dashboard", "story"];
const SIGNED_IN_KEY = "meridian:signedIn";

function getInitialSignedIn(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SIGNED_IN_KEY) === "true";
}

function getInitialView(): MeridianView {
  if (typeof window === "undefined") return "hero";
  const hash = window.location.hash.replace("#", "") as MeridianView;
  if (!VALID_VIEWS.includes(hash)) return "hero";
  // Gate dashboard at initialization — if not signed in, fall back to onboarding
  if (hash === "dashboard" && !getInitialSignedIn()) {
    window.history.replaceState(null, "", "#onboarding");
    return "onboarding";
  }
  return hash;
}

export default function Home() {
  const [view, setView] = useState<MeridianView>(getInitialView);
  const [signedIn, setSignedIn] = useState<boolean>(getInitialSignedIn);

  const handleSignIn = useCallback(() => {
    setSignedIn(true);
    try {
      localStorage.setItem(SIGNED_IN_KEY, "true");
    } catch {
      /* ignore quota errors */
    }
    // Navigate to dashboard immediately — bypass the gate since we just signed in
    setView("dashboard");
    window.history.replaceState(null, "", "#dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSignOut = useCallback(() => {
    setSignedIn(false);
    try {
      localStorage.removeItem(SIGNED_IN_KEY);
    } catch {
      /* ignore */
    }
    setView("hero");
    window.history.replaceState(null, "", "#hero");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleViewChange = useCallback(
    (v: MeridianView) => {
      // Gate dashboard access — must complete onboarding first
      if (v === "dashboard" && !signedIn) {
        setView("onboarding");
        window.history.replaceState(null, "", "#onboarding");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      setView(v);
      window.history.replaceState(null, "", `#${v}`);
    },
    [signedIn]
  );

  // Listen for back/forward navigation via hashchange
  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace("#", "") as MeridianView;
      if (!VALID_VIEWS.includes(h)) return;
      // Block dashboard via hash if not signed in
      if (h === "dashboard" && !signedIn) {
        setView("onboarding");
        window.history.replaceState(null, "", "#onboarding");
        return;
      }
      setView(h);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [signedIn]);

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      <MeridianNav
        view={view}
        onViewChange={handleViewChange}
        signedIn={signedIn}
        onSignOut={handleSignOut}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex-shrink-0"
        >
          {view === "hero" && <MeridianHero onViewChange={handleViewChange} />}
          {view === "onboarding" && (
            <MeridianOnboarding
              onViewChange={handleViewChange}
              onSignIn={handleSignIn}
            />
          )}
          {view === "dashboard" && (
            <MeridianDashboard
              onViewChange={handleViewChange}
              onSignOut={handleSignOut}
            />
          )}
          {view === "story" && <MeridianStory onViewChange={handleViewChange} />}
        </motion.main>
      </AnimatePresence>

      {/* Global footer */}
      <footer className="relative z-20 mt-auto border-t border-border/50 glass-strong">
        {/* Top hairline accent */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.78 0.13 84 / 0.35) 30%, oklch(0.78 0.13 84 / 0.5) 50%, oklch(0.78 0.13 84 / 0.35) 70%, transparent)",
          }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-[0.7rem] sm:text-[0.76rem]">
            {/* Brand */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className="font-display text-base sm:text-lg text-foreground tracking-tight">
                Meridian
              </span>
              <span className="text-border">·</span>
              <span className="tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground">
                Financial Intelligence Interface
              </span>
            </div>

            {/* Nav links */}
            <nav className="flex items-center gap-1 sm:gap-1.5">
              <button
                onClick={() => handleViewChange("hero")}
                className="px-2.5 sm:px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors tracking-wide"
              >
                Overview
              </button>
              <button
                onClick={() => handleViewChange("onboarding")}
                className="px-2.5 sm:px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors tracking-wide"
              >
                Onboarding
              </button>
              <button
                onClick={() => handleViewChange("dashboard")}
                className="px-2.5 sm:px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors tracking-wide"
              >
                Dashboard
              </button>
              <button
                onClick={() => handleViewChange("story")}
                className="px-2.5 sm:px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors tracking-wide"
              >
                Story
              </button>
            </nav>

            {/* Copyright */}
            <div className="tracking-[0.12rem] sm:tracking-[0.14em] uppercase text-muted-foreground/80 flex-shrink-0">
              © 2026 Meridian
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
