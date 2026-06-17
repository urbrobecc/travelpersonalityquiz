"use client";

import { motion } from "framer-motion";
import WorldShell from "../WorldShell";
import { Pill } from "../ui";
import { WORLDS, world3 } from "@/data/worlds";

const world = WORLDS[2];

export default function World3() {
  return (
    <WorldShell world={world} message={world3.message}>
      <div className="flex justify-center">
        <Pill accent={world.accent}>🏆 New weekly competitions</Pill>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {world3.competitions.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.35 + i * 0.1, type: "spring", stiffness: 220 }}
            whileHover={{ y: -6, rotate: 1 }}
            className="relative flex flex-col items-center rounded-2xl border border-line bg-white p-4 text-center shadow-[0_18px_45px_-28px_rgba(15,15,30,0.4)]"
          >
            <span
              className="absolute -top-2 right-2 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase"
              style={{ color: world.accent, background: world.soft }}
            >
              {c.tag}
            </span>
            <motion.div
              className="text-4xl"
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            >
              {c.emoji}
            </motion.div>
            <div className="mt-2 text-sm font-bold text-ink">{c.title}</div>
            {/* medal */}
            <div className="mt-2 text-lg">🥇</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mx-auto mt-5 flex w-fit items-center gap-3 rounded-full border border-line bg-white px-4 py-2 text-sm text-muted shadow-sm"
      >
        <span className="font-semibold text-ink">Games · Status · Belonging</span>
        <span aria-hidden>—</span>
        <span>the loop that keeps builders coming back</span>
      </motion.div>
    </WorldShell>
  );
}
