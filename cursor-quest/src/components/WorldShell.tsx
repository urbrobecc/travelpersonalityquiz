"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Character from "./Character";
import type { WorldMeta } from "@/data/worlds";

// Per-world layout. The hero "jumps" into the world on mount (drop + squash),
// matching the brief's "character automatically jumps into each world".
export default function WorldShell({
  world,
  children,
  message,
  heroSize = 132,
}: {
  world: WorldMeta;
  children: ReactNode;
  message?: string;
  heroSize?: number;
}) {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 pb-28 pt-24 sm:pt-28">
      {/* world tag */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-2"
      >
        <span
          className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
          style={{ color: world.accent, background: `${world.accent}14` }}
        >
          World {world.index} · {world.theme}
        </span>
      </motion.div>

      {/* jumping hero + title */}
      <div className="mt-2 flex flex-col items-center text-center">
        <motion.div
          initial={{ y: -120, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 16, mass: 0.7 }}
          className="relative"
        >
          {/* landing dust ring */}
          <motion.span
            className="absolute -bottom-1 left-1/2 h-3 w-24 -translate-x-1/2 rounded-full"
            style={{ background: `${world.accent}22` }}
            initial={{ scaleX: 0.4, opacity: 0 }}
            animate={{ scaleX: [0.4, 1.2, 1], opacity: [0, 0.8, 0] }}
            transition={{ delay: 0.25, duration: 0.5 }}
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ delay: 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Character size={heroSize} />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          {world.name}
        </motion.h1>
      </div>

      {/* world content */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-6 flex flex-1 flex-col"
      >
        {children}
      </motion.div>

      {/* key message */}
      {message && (
        <motion.p
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-7 max-w-xl text-balance text-center font-display text-xl font-semibold sm:text-2xl"
          style={{ color: world.accent }}
        >
          &ldquo;{message}&rdquo;
        </motion.p>
      )}
    </div>
  );
}
