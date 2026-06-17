"use client";

import { motion } from "framer-motion";
import WorldShell from "../WorldShell";
import { Card, Pill } from "../ui";
import { WORLDS, world2 } from "@/data/worlds";

const world = WORLDS[1];

export default function World2() {
  return (
    <WorldShell world={world} message={world2.message}>
      <div className="flex justify-center">
        <Pill accent={world.accent}>🚀 Flagship initiative</Pill>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="mx-auto mt-3 w-fit rounded-2xl px-6 py-3 text-center font-display text-2xl font-bold text-white shadow-lg sm:text-3xl"
        style={{ background: world.accent }}
      >
        &ldquo;{world2.initiative}&rdquo;
      </motion.div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {world2.cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.12 }}
            whileHover={{ y: -6 }}
          >
            <Card accent={world.accent} className="h-full">
              <div
                className="grid h-11 w-11 place-items-center rounded-xl text-2xl"
                style={{ background: world.soft }}
              >
                {c.emoji}
              </div>
              <h3 className="mt-3 font-display font-bold text-ink">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.body}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </WorldShell>
  );
}
