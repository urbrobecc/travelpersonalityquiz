import { motion } from "framer-motion";
import BeccaCharacter from "../components/BeccaCharacter";
import Particles from "../components/Particles";
import { GlowButton } from "../components/ui";
import { WORLDS } from "../data/quest";
import { sound } from "../lib/sound";

interface TitleScreenProps {
  onStart: (fast: boolean) => void;
}

export default function TitleScreen({ onStart }: TitleScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-16">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #22d3ee22 0%, transparent 55%), radial-gradient(100% 90% at 80% 110%, #a855f71a 0%, transparent 50%), linear-gradient(180deg, #06060c 0%, #0a0a18 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 grid-floor [mask-image:linear-gradient(to_top,black,transparent)]" />
      <Particles color="#22d3ee" density={70} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-1 font-pixel text-[9px] uppercase tracking-widest text-neon-cyan"
        >
          A Product Marketing Portfolio Quest
        </motion.span>

        <div className="relative mb-2">
          <div className="absolute -inset-10 -z-10 rounded-full bg-neon-cyan/10 blur-3xl" />
          <BeccaCharacter size={150} />
        </div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 160 }}
          className="font-display text-5xl font-bold tracking-tight sm:text-7xl"
        >
          <span className="gradient-text bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet bg-[length:200%_auto] animate-shimmer">
            Becca's Cursor Quest
          </span>
        </motion.h1>

        <p className="mt-4 max-w-xl text-balance text-base text-white/70 sm:text-lg">
          A five-world journey through how I'd grow Cursor's community, content,
          and product-led engine — and where I'd take it next.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <GlowButton
            variant="primary"
            className="px-8 py-4 text-base"
            onClick={() => {
              sound.start();
              onStart(false);
            }}
          >
            ▶ Start Quest
          </GlowButton>
          <GlowButton
            variant="amber"
            className="px-8 py-4 text-base"
            onClick={() => {
              sound.start();
              onStart(true);
            }}
          >
            ⚡ Hiring Manager Mode · 90s
          </GlowButton>
        </div>

        <p className="mt-4 text-xs text-white/40">
          ~3 minutes · no login · sound on · best with audio 🔊
        </p>

        {/* World preview track */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {WORLDS.map((w) => (
            <motion.div
              key={w.id}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: `${w.accent}44`,
                background: `${w.accent}10`,
                color: w.accent,
              }}
            >
              <span className="text-base">{w.emoji}</span>
              <span className="font-semibold">{w.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
