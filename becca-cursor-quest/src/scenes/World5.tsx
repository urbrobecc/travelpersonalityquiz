import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import FastWorld from "../components/FastWorld";
import { Panel, Pill, WorldTag } from "../components/ui";
import { WORLDS, cityDistricts } from "../data/quest";
import type { District } from "../data/quest";
import { sound } from "../lib/sound";

const world = WORLDS[4];
const heights = [88, 70, 100, 78];

export default function World5({ fastMode }: { fastMode: boolean }) {
  const [active, setActive] = useState<District | null>(null);

  if (fastMode) return <FastWorld world={world} />;

  const select = (d: District) => {
    sound.reveal();
    setActive(d);
  };

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        Cursor City 2030
      </h2>
      <p className="mt-2 text-sm text-white/60">
        A look at the future. Click a district to reveal its long-term vision.
      </p>

      <div className="mt-6 grid flex-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Skyline */}
        <Panel accent={world.accent} className="relative flex items-end justify-center overflow-hidden">
          <div className="absolute inset-0 grid-floor opacity-30" />
          <div
            className="absolute inset-x-0 top-0 h-24"
            style={{
              background: `radial-gradient(60% 100% at 50% 0%, ${world.accent}22, transparent)`,
            }}
          />
          <div className="relative z-10 grid w-full grid-cols-4 items-end gap-3 px-2 pb-2">
            {cityDistricts.map((d, i) => {
              const isActive = active?.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onMouseEnter={() => sound.hover()}
                  onClick={() => select(d)}
                  className="group flex flex-col items-center focus:outline-none"
                  aria-label={d.name}
                >
                  <span className="mb-1 text-2xl transition-transform group-hover:-translate-y-1">
                    {d.emoji}
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heights[i]}px` }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
                    whileHover={{ scale: 1.04 }}
                    className="relative w-full overflow-hidden rounded-t-lg border-x border-t"
                    style={{
                      borderColor: isActive ? d.color : `${d.color}55`,
                      background: `linear-gradient(180deg, ${d.color}${isActive ? "44" : "22"}, rgba(8,8,16,0.9))`,
                      boxShadow: isActive ? `0 0 26px ${d.color}` : "none",
                    }}
                  >
                    {/* lit windows */}
                    <div className="grid grid-cols-3 gap-1 p-2">
                      {Array.from({ length: 9 }).map((_, w) => (
                        <span
                          key={w}
                          className="h-1.5 w-full rounded-sm animate-twinkle"
                          style={{
                            background: d.color,
                            opacity: 0.5,
                            animationDelay: `${(w % 3) * 0.4 + i * 0.2}s`,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                  <span className="mt-2 text-center text-[11px] font-semibold text-white/75">
                    {d.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Vision detail */}
        <Panel accent={world.accent} className="min-h-[220px]">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
              >
                <Pill color={active.color}>
                  {active.emoji} {active.name}
                </Pill>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {active.initiative}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {active.vision}
                </p>
                <p
                  className="mt-4 font-pixel text-[9px] uppercase tracking-widest"
                  style={{ color: active.color }}
                >
                  Long-term growth vision
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid h-full place-items-center text-center"
              >
                <div>
                  <p className="text-4xl">🌆</p>
                  <p className="mt-3 text-sm text-white/45">
                    The skyline of Cursor's future awaits — pick a district.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Panel>
      </div>
    </div>
  );
}
