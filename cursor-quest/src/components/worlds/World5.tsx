"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import WorldShell from "../WorldShell";
import { GhostButton, Pill, PrimaryButton } from "../ui";
import { WORLDS, world5 } from "@/data/worlds";
import { fireFinale } from "@/lib/confetti";
import { sound } from "@/lib/sound";

const world = WORLDS[4];

export default function World5({ onRestart }: { onRestart: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(() => {
      fireFinale();
      sound.win();
    }, 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <WorldShell world={world}>
      <div className="flex justify-center">
        <Pill accent={world.accent}>🌍 100 Things Built With Cursor</Pill>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {world5.examples.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 240 }}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center rounded-2xl border border-line bg-white p-4 text-center shadow-sm"
          >
            <span className="text-3xl">{e.emoji}</span>
            <span className="mt-2 text-sm font-semibold text-ink">{e.title}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-3 text-center text-xs text-muted"
      >
        &hellip;and{" "}
        <span className="font-semibold text-ink">96 more</span> — agents, tools,
        sites, games, side-projects, startups.
      </motion.div>

      <motion.p
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="mx-auto mt-6 max-w-xl text-balance text-center font-display text-2xl font-bold sm:text-3xl"
        style={{ color: world.accent }}
      >
        &ldquo;{world5.message}&rdquo;
      </motion.p>

      {/* Planted finish flag */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 180 }}
        className="mx-auto mt-8 flex w-fit flex-col items-center"
      >
        <div className="relative flex items-end">
          <div className="h-28 w-1.5 rounded-full bg-ink" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 160 }}
            style={{ originX: 0, background: world.accent }}
            className="absolute left-1.5 top-1 rounded-r-lg px-4 py-3 text-white shadow-lg"
          >
            <div className="flex items-center gap-2 whitespace-nowrap font-display text-sm font-bold sm:text-base">
              🚩 Built by Becca Meyer
            </div>
            <div className="whitespace-nowrap font-mono text-[11px] opacity-90">
              Future PMM @ Cursor
            </div>
          </motion.div>
        </div>
        <div className="mt-1 h-2 w-24 rounded-full bg-ink/10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mb-2 mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <PrimaryButton accent={world.accent} onClick={onRestart}>
          ↺ Play Again
        </PrimaryButton>
        <GhostButton href="https://www.cursor.com">Visit Cursor →</GhostButton>
      </motion.div>
    </WorldShell>
  );
}
