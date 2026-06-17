"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sound } from "@/lib/sound";

export function PrimaryButton({
  children,
  onClick,
  accent = "#0e0e12",
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  accent?: string;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      onMouseEnter={() => sound.hover()}
      onClick={() => {
        sound.click();
        onClick?.();
      }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-colors ${className}`}
      style={{ background: accent }}
    >
      {children}
    </motion.button>
  );
}

export function GhostButton({
  children,
  onClick,
  href,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-2xl border border-line bg-white px-6 py-3 font-semibold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${className}`;
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        onClick={() => sound.click()}
        onMouseEnter={() => sound.hover()}
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      onMouseEnter={() => sound.hover()}
      onClick={() => {
        sound.click();
        onClick?.();
      }}
      className={cls}
    >
      {children}
    </button>
  );
}

export function Pill({
  children,
  accent = "#0e0e12",
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
      style={{ color: accent, background: `${accent}14`, border: `1px solid ${accent}33` }}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  accent,
}: {
  children: ReactNode;
  className?: string;
  accent?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-line bg-white p-5 shadow-[0_18px_45px_-25px_rgba(15,15,30,0.35)] ${className}`}
      style={accent ? { borderColor: `${accent}33` } : undefined}
    >
      {children}
    </div>
  );
}

export function SpeechBubble({
  children,
  accent = "#6366f1",
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      className="relative max-w-md rounded-3xl border bg-white px-5 py-4 text-sm font-medium leading-relaxed text-ink shadow-[0_18px_45px_-25px_rgba(15,15,30,0.4)]"
      style={{ borderColor: `${accent}44` }}
    >
      <span
        className="absolute -bottom-2 left-10 h-4 w-4 rotate-45 border-b border-r bg-white"
        style={{ borderColor: `${accent}44` }}
      />
      {children}
    </motion.div>
  );
}
