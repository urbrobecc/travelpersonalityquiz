"use client";

import { motion } from "framer-motion";
import WorldShell from "../WorldShell";
import { SpeechBubble } from "../ui";
import { WORLDS, world1 } from "@/data/worlds";

const world = WORLDS[0];

export default function World1() {
  return (
    <WorldShell world={world}>
      <p className="mb-4 text-center text-sm text-muted">
        Obstacles dodged on the way in:
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {world1.obstacles.map((o, i) => (
          <motion.div
            key={o.label}
            initial={{ opacity: 0, y: 18, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.35 + i * 0.12 }}
            className="relative overflow-hidden rounded-2xl border-2 border-dashed border-line bg-white px-4 py-5 text-center"
          >
            <div className="text-3xl opacity-40 grayscale">{o.emoji}</div>
            <div className="mt-2 font-semibold text-muted line-through decoration-rose-400 decoration-2">
              {o.label}
            </div>
            {/* dodged stamp */}
            <motion.div
              initial={{ scale: 0, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: -12, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.12, type: "spring", stiffness: 300, damping: 12 }}
              className="absolute right-2 top-2 rounded-md border-2 border-rose-500 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wide text-rose-500"
            >
              Dodged
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="mt-7 flex justify-center">
        <SpeechBubble accent={world.accent}>
          Hi Cursor team 👋 Instead of telling you what I&rsquo;d do here,{" "}
          <span className="font-bold text-ink">I built it.</span>
        </SpeechBubble>
      </div>
    </WorldShell>
  );
}
