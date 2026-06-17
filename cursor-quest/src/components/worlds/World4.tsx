"use client";

import { motion } from "framer-motion";
import WorldShell from "../WorldShell";
import { Pill } from "../ui";
import { WORLDS, world4 } from "@/data/worlds";

const world = WORLDS[3];
const medals = ["🥇", "🥈", "🥉"];

export default function World4() {
  return (
    <WorldShell world={world} message={world4.message}>
      <div className="flex justify-center">
        <Pill accent={world.accent}>
          <span className="font-mono">{world4.hashtag}</span> · live leaderboard
        </Pill>
      </div>

      <div className="mx-auto mt-5 w-full max-w-xl space-y-2">
        {world4.leaderboard.map((row, i) => (
          <motion.div
            key={row.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.1 }}
            className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 shadow-sm sm:px-4"
          >
            <div className="w-6 shrink-0 text-center text-lg">
              {medals[i] ?? <span className="font-display font-bold text-muted">{row.rank}</span>}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-sm font-semibold text-ink">
                  {row.name}
                </span>
                <span className="shrink-0 text-xs font-semibold text-muted">
                  🔥 {row.streak}d
                </span>
              </div>
              {/* streak progress toward 30 days */}
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-line">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: world.accent }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(row.streak / 30) * 100}%` }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
            <div
              className="shrink-0 font-display text-sm font-bold tabular-nums"
              style={{ color: world.accent }}
            >
              {row.points.toLocaleString()}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 text-center text-sm text-muted"
      >
        Public streaks turn learning into momentum &mdash; and momentum is contagious.
      </motion.p>
    </WorldShell>
  );
}
