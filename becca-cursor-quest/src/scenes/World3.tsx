import { motion } from "framer-motion";
import { useState } from "react";
import Burst from "../components/Burst";
import FastWorld from "../components/FastWorld";
import { WorldTag } from "../components/ui";
import { WORLDS, contentClosing, contentPowerUps } from "../data/quest";
import { sound } from "../lib/sound";

const world = WORLDS[2];

export default function World3({ fastMode }: { fastMode: boolean }) {
  const [collected, setCollected] = useState<Set<string>>(new Set());

  if (fastMode) return <FastWorld world={world} />;

  const collect = (id: string) => {
    if (collected.has(id)) return;
    sound.collect();
    setCollected((prev) => new Set(prev).add(id));
  };

  const allCollected = collected.size === contentPowerUps.length;

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        Content Users Actively Share
      </h2>
      <p className="mt-2 text-sm text-white/60">
        Collect each content power-up to reveal a campaign concept.{" "}
        <span style={{ color: world.accent }}>
          {collected.size}/{contentPowerUps.length} collected
        </span>
      </p>

      <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contentPowerUps.map((p, i) => {
          const got = collected.has(p.id);
          return (
            <motion.button
              key={p.id}
              type="button"
              onMouseEnter={() => sound.hover()}
              onClick={() => collect(p.id)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden rounded-2xl border p-5 text-left transition-colors"
              style={{
                borderColor: got ? p.color : "rgba(255,255,255,0.12)",
                background: got
                  ? `linear-gradient(160deg, ${p.color}22, rgba(10,10,20,0.6))`
                  : "rgba(16,16,31,0.7)",
                boxShadow: got ? `0 0 24px ${p.color}33` : "none",
              }}
            >
              {got && <Burst color={p.color} count={12} />}
              <div className="flex items-center justify-between">
                <motion.span
                  className="text-3xl"
                  animate={got ? {} : { y: [0, -6, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.2 }}
                >
                  {p.emoji}
                </motion.span>
                <span
                  className="grid h-6 w-6 place-items-center rounded-full border text-xs"
                  style={{
                    borderColor: got ? p.color : "rgba(255,255,255,0.2)",
                    color: got ? p.color : "rgba(255,255,255,0.3)",
                    background: got ? `${p.color}22` : "transparent",
                  }}
                >
                  {got ? "✓" : "+"}
                </span>
              </div>
              <h3 className="mt-3 font-display font-semibold text-white">
                {p.name}
              </h3>
              <p className="mt-1 text-xs text-white/60">{p.concept}</p>

              <motion.div
                initial={false}
                animate={{
                  height: got ? "auto" : 0,
                  opacity: got ? 1 : 0,
                  marginTop: got ? 12 : 0,
                }}
                className="overflow-hidden"
              >
                <div
                  className="rounded-lg px-3 py-2 text-xs font-medium"
                  style={{ background: `${p.color}1a`, color: p.color }}
                >
                  🎬 {p.example}
                </div>
              </motion.div>
            </motion.button>
          );
        })}

        {/* Closing tile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            boxShadow: allCollected
              ? `0 0 30px ${world.accent}55`
              : "0 0 0 transparent",
          }}
          className="grid place-items-center rounded-2xl border border-dashed p-5 text-center"
          style={{ borderColor: `${world.accent}55` }}
        >
          <div>
            <p className="text-4xl">{allCollected ? "🎉" : "📦"}</p>
            <p
              className="mt-3 font-display text-lg font-semibold"
              style={{ color: world.accent }}
            >
              “{contentClosing}”
            </p>
            {!allCollected && (
              <p className="mt-2 text-xs text-white/40">
                Collect them all to complete the set.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
