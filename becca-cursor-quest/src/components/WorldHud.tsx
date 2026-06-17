import { motion } from "framer-motion";
import { WORLDS } from "../data/quest";
import type { Scene } from "../data/quest";

interface WorldHudProps {
  current: Scene;
  fastMode: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onRestart: () => void;
}

// Persistent top HUD: a Nintendo-style world-map progress track plus controls.
export default function WorldHud({
  current,
  fastMode,
  muted,
  onToggleMute,
  onRestart,
}: WorldHudProps) {
  const currentIndex = WORLDS.findIndex((w) => w.id === current);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink-800/70 px-3 py-2 backdrop-blur-md sm:px-5 sm:py-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="font-pixel text-[9px] text-neon-cyan sm:text-[10px]">
            BECCA'S QUEST
          </span>
          {fastMode && (
            <span className="hidden rounded-full border border-neon-amber/60 bg-neon-amber/15 px-2 py-0.5 font-pixel text-[8px] text-neon-amber sm:inline">
              HM MODE
            </span>
          )}
        </div>

        {/* World map track */}
        <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2">
          {WORLDS.map((w, i) => {
            const done = i < currentIndex;
            const active = i === currentIndex;
            return (
              <div key={w.id} className="flex items-center gap-1.5 sm:gap-2">
                <motion.div
                  className="relative grid place-items-center rounded-full border text-[10px]"
                  style={{
                    width: active ? 26 : 18,
                    height: active ? 26 : 18,
                    borderColor: active || done ? w.accent : "#ffffff22",
                    background: active
                      ? `${w.accent}33`
                      : done
                        ? `${w.accent}22`
                        : "transparent",
                    color: active || done ? w.accent : "#ffffff55",
                  }}
                  animate={active ? { scale: [1, 1.12, 1] } : {}}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  title={`World ${w.index}: ${w.label}`}
                >
                  {done ? "✓" : active ? w.emoji : w.index}
                  {active && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ boxShadow: `0 0 14px ${w.accent}` }}
                    />
                  )}
                </motion.div>
                {i < WORLDS.length - 1 && (
                  <span
                    className="h-0.5 w-3 rounded-full sm:w-6"
                    style={{
                      background: i < currentIndex ? w.accent : "#ffffff22",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sounds" : "Mute sounds"}
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            {muted ? "🔇" : "🔊"}
          </button>
          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart quest"
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            ↺
          </button>
        </div>
      </div>
    </header>
  );
}
