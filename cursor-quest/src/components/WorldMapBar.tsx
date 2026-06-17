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
// A small avatar token hops along the path between 5 flag nodes.
export default function WorldMapBar({
  currentIndex,
  muted,
  onToggleMute,
  onRestart,
}: WorldMapBarProps) {
  const n = WORLDS.length;
  const accent = WORLDS[currentIndex - 1].accent;
  // fraction (0..1) of progress across the node centers
  const fraction = (currentIndex - 1) / (n - 1);
  // nodes are 32px wide inside 12px padding → centers sit 28px from each edge
  const fillWidth = `calc((100% - 56px) * ${fraction})`;
  const tokenLeft = `calc((100% - 56px) * ${fraction} + 28px)`;

  return (
    <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-3xl border border-line bg-white/95 px-3 py-3 shadow-[0_18px_45px_-25px_rgba(15,15,30,0.55)] backdrop-blur sm:gap-4 sm:px-5">
        {/* World counter */}
        <div className="flex shrink-0 items-center gap-2">
          <span
            className="grid h-9 w-9 place-items-center rounded-xl font-display text-base font-bold text-white"
            style={{ background: accent }}
          >
            {currentIndex}
          </span>
          <div className="leading-none">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              World
            </div>
            <div className="font-display text-sm font-bold text-ink">
              {currentIndex}
              <span className="text-muted"> / {n}</span>
            </div>
          </div>
        </div>

        {/* map track */}
        <div className="relative flex-1 px-3">
          {/* base track */}
          <div className="absolute left-7 right-7 top-1/2 h-2 -translate-y-1/2 rounded-full bg-[#ececf3]" />
          {/* filled track */}
          <motion.div
            className="absolute left-7 top-1/2 h-2 -translate-y-1/2 rounded-full"
            style={{ background: accent, boxShadow: `0 0 10px ${accent}66` }}
            initial={false}
            animate={{ width: fillWidth }}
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
                  className="grid h-8 w-8 place-items-center rounded-full border-2 bg-white text-[12px] font-bold shadow-sm transition-colors"
                  style={{
                    borderColor: done || active ? w.accent : "#dcdce6",
                    color: done || active ? w.accent : "#b3b3c2",
                    background: active ? `${w.accent}1f` : "#fff",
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
            className="absolute -top-6 z-10"
            initial={false}
            animate={{ left: tokenLeft }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
            style={{ translateX: "-50%" }}
          >
            <motion.div
              key={currentIndex}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 0.5 }}
              className="grid h-7 w-7 place-items-center rounded-full text-sm shadow-md ring-2 ring-white"
              style={{ background: accent }}
            >
              <span className="text-[12px]">🧗‍♀️</span>
            </motion.div>
          </motion.div>
        </div>

        {/* controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.click();
              onToggleMute();
            }}
            aria-label={muted ? "Unmute" : "Mute"}
            className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-white text-sm text-muted transition hover:text-ink"
          >
            {muted ? "🔇" : "🔊"}
          </button>
          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart"
            className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-white text-sm text-muted transition hover:text-ink"
          >
            ↺
          </button>
        </div>
      </div>
    </div>
  );
}
