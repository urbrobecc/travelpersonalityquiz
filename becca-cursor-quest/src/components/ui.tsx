import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sound } from "../lib/sound";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost" | "amber" | "violet";
  className?: string;
  ariaLabel?: string;
}

const variantMap: Record<string, string> = {
  primary:
    "bg-neon-cyan/15 border-neon-cyan/60 text-neon-cyan hover:bg-neon-cyan/25 shadow-glow",
  violet:
    "bg-neon-violet/15 border-neon-violet/60 text-neon-violet hover:bg-neon-violet/25 shadow-glow-violet",
  amber:
    "bg-neon-amber/15 border-neon-amber/60 text-neon-amber hover:bg-neon-amber/25 shadow-glow-amber",
  ghost:
    "bg-white/5 border-white/15 text-white/80 hover:bg-white/10 hover:text-white",
};

export function GlowButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  ariaLabel,
}: GlowButtonProps) {
  const cls = `group relative inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 font-display text-sm font-semibold tracking-wide transition-all duration-200 ${variantMap[variant]} ${className}`;
  const handleClick = () => {
    sound.click();
    onClick?.();
  };
  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        onClick={() => sound.click()}
        onMouseEnter={() => sound.hover()}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={cls}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={handleClick}
      onMouseEnter={() => sound.hover()}
      className={cls}
    >
      {content}
    </button>
  );
}

export function Panel({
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
      className={`relative rounded-2xl border border-white/10 bg-ink-700/70 p-5 backdrop-blur-md shadow-panel ${className}`}
      style={accent ? { boxShadow: `0 0 0 1px ${accent}22, 0 20px 60px -20px #000` } : undefined}
    >
      {children}
    </div>
  );
}

export function SpeechBubble({
  children,
  accent = "#22d3ee",
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="relative max-w-md rounded-2xl border bg-ink-700/90 px-5 py-4 text-sm leading-relaxed text-white/90 backdrop-blur"
      style={{ borderColor: `${accent}55` }}
    >
      <span
        className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 border-b border-r bg-ink-700/90"
        style={{ borderColor: `${accent}55` }}
      />
      {children}
    </motion.div>
  );
}

export function Pill({
  children,
  color = "#22d3ee",
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold"
      style={{ color, borderColor: `${color}66`, background: `${color}14` }}
    >
      {children}
    </span>
  );
}

export function WorldTag({
  index,
  label,
  accent,
}: {
  index: number;
  label: string;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="grid h-9 w-9 place-items-center rounded-lg border font-pixel text-[10px]"
        style={{ color: accent, borderColor: `${accent}66`, background: `${accent}18` }}
      >
        {index}
      </span>
      <span
        className="font-pixel text-[10px] uppercase tracking-widest"
        style={{ color: accent }}
      >
        World {index} · {label}
      </span>
    </div>
  );
}
