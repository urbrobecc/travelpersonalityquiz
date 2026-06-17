import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Burst from "../components/Burst";
import FastWorld from "../components/FastWorld";
import { Panel, Pill, WorldTag } from "../components/ui";
import {
  WORLDS,
  communityFlywheel,
  communityLocations,
} from "../data/quest";
import type { Location } from "../data/quest";
import { sound } from "../lib/sound";

const world = WORLDS[1];

export default function World2({ fastMode }: { fastMode: boolean }) {
  const [active, setActive] = useState<Location | null>(null);
  const [visited, setVisited] = useState<Set<string>>(new Set());

  if (fastMode) return <FastWorld world={world} />;

  const select = (loc: Location) => {
    sound.reveal();
    setActive(loc);
    setVisited((prev) => new Set(prev).add(loc.id));
  };

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        Growing the World's Best AI Builder Community
      </h2>
      <p className="mt-2 text-sm text-white/60">
        Tap each location to reveal a strategic initiative.{" "}
        <span style={{ color: world.accent }}>
          {visited.size}/{communityLocations.length} explored
        </span>
      </p>

      <div className="mt-6 grid flex-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Interactive map */}
        <Panel accent={world.accent} className="relative min-h-[320px] overflow-hidden">
          <div className="absolute inset-0 grid-floor opacity-40" />
          {/* connecting paths */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M22 60 Q 36 40 50 30 T 76 56"
              stroke={`${world.accent}55`}
              strokeWidth="0.5"
              strokeDasharray="2 2"
              fill="none"
            />
            <path
              d="M50 30 L 50 78"
              stroke={`${world.accent}33`}
              strokeWidth="0.5"
              strokeDasharray="2 2"
              fill="none"
            />
          </svg>

          {communityLocations.map((loc) => {
            const isVisited = visited.has(loc.id);
            const isActive = active?.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onMouseEnter={() => sound.hover()}
                onClick={() => select(loc)}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                aria-label={loc.name}
              >
                <span className="relative grid place-items-center">
                  {isActive && <Burst color={world.accent} />}
                  {!isVisited && (
                    <span
                      className="absolute h-12 w-12 animate-pulseRing rounded-full border"
                      style={{ borderColor: world.accent }}
                    />
                  )}
                  <motion.span
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.92 }}
                    className="grid h-12 w-12 place-items-center rounded-full border-2 text-xl transition-colors"
                    style={{
                      borderColor: world.accent,
                      background: isVisited
                        ? `${world.accent}33`
                        : "rgba(10,10,20,0.85)",
                      boxShadow: isActive ? `0 0 22px ${world.accent}` : "none",
                    }}
                  >
                    {loc.emoji}
                  </motion.span>
                  <span className="mt-1 block whitespace-nowrap text-center text-[11px] font-semibold text-white/80">
                    {loc.name}
                  </span>
                </span>
              </button>
            );
          })}
        </Panel>

        {/* Detail + flywheel */}
        <div className="flex flex-col gap-4">
          <Panel accent={world.accent} className="min-h-[150px]">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <Pill color={world.accent}>{active.emoji} {active.name}</Pill>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {active.initiative}
                  </h3>
                  <p className="mt-2 text-sm text-white/70">{active.blurb}</p>
                  <div
                    className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold"
                    style={{ background: `${world.accent}1a`, color: world.accent }}
                  >
                    📊 {active.outcome}
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid h-full place-items-center text-center text-sm text-white/40"
                >
                  Select a location on the map to reveal its initiative →
                </motion.p>
              )}
            </AnimatePresence>
          </Panel>

          {/* Community flywheel */}
          <Panel accent={world.accent}>
            <p className="mb-3 font-pixel text-[10px] uppercase tracking-widest text-white/50">
              The Community Flywheel
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {communityFlywheel.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.15 }}
                    className="rounded-lg border px-2.5 py-1.5 text-xs text-white/80"
                    style={{ borderColor: `${world.accent}44`, background: `${world.accent}10` }}
                  >
                    {step}
                  </motion.span>
                  <span style={{ color: world.accent }}>
                    {i < communityFlywheel.length - 1 ? "↻" : "⟲"}
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
