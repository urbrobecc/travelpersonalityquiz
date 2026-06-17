"use client";

import { motion } from "framer-motion";
import Character from "../Character";
import { PrimaryButton } from "../ui";
import { WORLDS } from "@/data/worlds";
import { sound } from "@/lib/sound";

export default function TitleScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
      >
        A playable job application
      </motion.div>

      <motion.div
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 15 }}
        className="mt-4"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Character size={168} />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 160 }}
        className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl"
      >
        Cursor Quest
        <span className="mt-1 block bg-gradient-to-r from-indigo-500 via-violet-500 to-rose-500 bg-clip-text text-2xl font-semibold text-transparent animate-shine sm:text-3xl">
          The First 100 Days
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-4 max-w-md text-balance text-base text-muted sm:text-lg"
      >
        Five tiny worlds on how I&rsquo;d help Cursor turn users into builders.
        A 60-second play-through &mdash; built, not pitched.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8"
      >
        <PrimaryButton
          accent="#0e0e12"
          className="px-10 py-4 text-lg"
          onClick={() => {
            sound.unlock();
            sound.win();
            onStart();
          }}
        >
          ▶ Press Start
        </PrimaryButton>
      </motion.div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {WORLDS.map((w, i) => (
          <motion.span
            key={w.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.07 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink shadow-sm"
          >
            <span>{w.emoji}</span>
            {w.name}
          </motion.span>
        ))}
      </div>

      <p className="mt-8 font-mono text-[11px] text-muted">
        🔊 sound on · no login · ~90 seconds
      </p>
    </div>
  );
}
