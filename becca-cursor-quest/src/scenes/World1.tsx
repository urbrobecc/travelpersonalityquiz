import { motion } from "framer-motion";
import BeccaCharacter from "../components/BeccaCharacter";
import FastWorld from "../components/FastWorld";
import { Panel, SpeechBubble, WorldTag } from "../components/ui";
import { WORLDS, beccaIntro } from "../data/quest";

const world = WORLDS[0];

export default function World1({ fastMode }: { fastMode: boolean }) {
  if (fastMode) return <FastWorld world={world} />;

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />

      <div className="mt-6 grid gap-8 md:grid-cols-[260px_1fr] md:items-start">
        {/* Becca + speech */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-full bg-neon-cyan/10 blur-2xl" />
            <BeccaCharacter size={200} />
          </div>
          <SpeechBubble accent={world.accent}>{beccaIntro.intro}</SpeechBubble>
        </div>

        {/* Content */}
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Meet Becca
          </h2>
          <p className="mt-2 text-white/60">
            Your guide through this quest — and a candidate who already thinks
            like a Cursor growth strategist.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {beccaIntro.highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
              >
                <Panel accent={world.accent} className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{h.icon}</span>
                    <h3 className="font-display font-semibold text-white">
                      {h.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-white/65">{h.body}</p>
                </Panel>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 font-display text-xl font-semibold text-glow"
            style={{ color: world.accent }}
          >
            “{beccaIntro.closing}”
          </motion.p>
        </div>
      </div>
    </div>
  );
}
