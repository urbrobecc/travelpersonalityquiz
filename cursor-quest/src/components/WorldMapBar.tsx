"use client";

import { motion } from "framer-motion";
import { WORLDS } from "@/data/worlds";
import { sound } from "@/lib/sound";

interface WorldMapBarProps {
  currentIndex: number; // 1..5
  muted: boolean;
  onToggleMute: () => void;
  onRestart: () => void;
}

// Mario / Smash-style world map that doubles as the progress bar.
// A small avatar token hops along a dashed path between 5 flag nodes.
export default function WorldMapBar({
  currentIndex,
  muted,
  onToggleMute,
  onRestart,
}: WorldMapBarProps) {
  const n = WORLDS.length;
  // token horizontal position as a % across the node centers
  const tokenLeft = `${((currentIndex - 1) / (n - 1)) * 100}%`;
  const progressPct = (currentIndex / n) * 100;

  return (
    <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-3xl border border-line bg-white/85 px-3 py-2.5 shadow-[0_18px_45px_-30px_rgba(15,15,30,0.5)] backdrop-blur sm:px-5 sm:py-3">
        <div className="hidden shrink-0 sm:block">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
            World
          </div>
          <div className="font-display text-lg font-bold leading-none text-ink">
            {currentIndex}
            <span className="text-muted">/{n}</span>
          </div>
        </div>

        {/* map track */}
        <div className="relative flex-1 px-2">
          {/* base path */}
          <div className="absolute left-2 right-2 top-1/2 h-1 -translate-y-1/2 rounded-full border-t-2 border-dashed border-line" />
          {/* filled path */}
          <motion.div
            className="absolute left-2 top-1/2 h-1 -translate-y-1/2 rounded-full"
            style={{ background: WORLDS[currentIndex - 1].accent }}
            animate={{ width: `calc(${progressPct}% - 16px)` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
          {/* nodes */}
          <div className="relative flex items-center justify-between">
            {WORLDS.map((w, i) => {
              const done = i + 1 < currentIndex;
              const active = i + 1 === currentIndex;
              return (
                <div
                  key={w.id}
                  className="grid h-7 w-7 place-items-center rounded-full border-2 bg-white text-[11px] transition-colors"
                  style={{
                    borderColor: done || active ? w.accent : "#e3e3ec",
                    color: done || active ? w.accent : "#b8b8c6",
                    background: active ? `${w.accent}1a` : "#fff",
                  }}
                  title={`World ${w.index}: ${w.name}`}
                >
                  {done ? "✓" : active ? w.emoji : w.index}
                </div>
              );
            })}
          </div>
          {/* hopping avatar token */}
          <motion.div
            className="absolute -top-5 z-10"
            initial={false}
            animate={{ left: tokenLeft }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
            style={{ translateX: "-50%" }}
          >
            <motion.div
              key={currentIndex}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.45 }}
              className="grid h-6 w-6 place-items-center rounded-full text-sm shadow"
              style={{ background: WORLDS[currentIndex - 1].accent }}
            >
              <span className="text-[11px]">🧗‍♀️</span>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.click();
              onToggleMute();
            }}
            aria-label={muted ? "Unmute" : "Mute"}
            className="grid h-8 w-8 place-items-center rounded-xl border border-line bg-white text-sm text-muted transition hover:text-ink"
          >
            {muted ? "🔇" : "🔊"}
          </button>
          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart"
            className="grid h-8 w-8 place-items-center rounded-xl border border-line bg-white text-sm text-muted transition hover:text-ink"
          >
            ↺
          </button>
        </div>
      </div>
    </div>
  );
}
