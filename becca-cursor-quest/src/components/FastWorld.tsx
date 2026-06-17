import { motion } from "framer-motion";
import { useEffect } from "react";
import { Panel, Pill, WorldTag } from "./ui";
import type { WorldMeta } from "../data/quest";
import { fastBeats } from "../data/quest";
import { sound } from "../lib/sound";

// Condensed single-screen world used in Hiring Manager Mode:
// one high-impact idea, one mock metric, one visual.
export default function FastWorld({ world }: { world: WorldMeta }) {
  const beat = fastBeats[world.id];
  useEffect(() => {
    sound.reveal();
  }, [world.id]);

  if (!beat) return null;

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        {world.title}
      </h2>

      <div className="mt-8 grid flex-1 items-center gap-6 md:grid-cols-2">
        {/* Visual */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
          className="relative mx-auto grid h-56 w-56 place-items-center rounded-3xl border sm:h-64 sm:w-64"
          style={{
            borderColor: `${world.accent}55`,
            background: `radial-gradient(circle at 50% 40%, ${world.accent}33, transparent 70%)`,
          }}
        >
          <span className="absolute inset-0 animate-pulseRing rounded-3xl border" style={{ borderColor: `${world.accent}55` }} />
          <span className="text-8xl drop-shadow-[0_0_25px_rgba(255,255,255,0.25)]">
            {beat.visual}
          </span>
        </motion.div>

        {/* Idea + metric */}
        <div className="space-y-5">
          <Pill color={world.accent}>⚡ High-Impact Play</Pill>
          <p className="font-display text-xl leading-snug text-white/90 sm:text-2xl">
            {beat.idea}
          </p>
          <Panel accent={world.accent} className="flex items-center gap-4">
            <motion.span
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="font-display text-4xl font-bold"
              style={{ color: world.accent }}
            >
              {beat.metric}
            </motion.span>
            <span className="text-sm text-white/60">{beat.metricLabel}</span>
          </Panel>
        </div>
      </div>
    </div>
  );
}
