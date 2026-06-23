"use client";

import { motion } from "framer-motion";

interface MeridianLogoProps {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}

/**
 * Meridian mark — a horizon line bisecting a perfect circle.
 * Represents "the line where money meets clarity".
 */
export function MeridianMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="url(#mrd-gold)"
        strokeWidth="1.2"
        opacity="0.9"
      />
      <circle
        cx="20"
        cy="20"
        r="12"
        stroke="url(#mrd-gold)"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <line
        x1="2"
        y1="20"
        x2="38"
        y2="20"
        stroke="url(#mrd-gold)"
        strokeWidth="1.4"
      />
      <circle cx="20" cy="20" r="2.4" fill="url(#mrd-gold)" />
      <defs>
        <linearGradient
          id="mrd-gold"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F4D9A6" />
          <stop offset="0.5" stopColor="#D4A574" />
          <stop offset="1" stopColor="#A8823E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MeridianLogo({
  size = 28,
  withWordmark = true,
  className = "",
}: MeridianLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <MeridianMark size={size} />
      {withWordmark && (
        <span
          className="font-display text-[1.35rem] leading-none tracking-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          Meridian
        </span>
      )}
    </div>
  );
}

export function MeridianMarkAnimated({ size = 28 }: { size?: number }) {
  return (
    <motion.div
      initial={{ rotate: -90, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <MeridianMark size={size} />
    </motion.div>
  );
}
