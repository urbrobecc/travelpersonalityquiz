import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import BeccaCharacter from "../components/BeccaCharacter";
import Burst from "../components/Burst";
import Particles from "../components/Particles";
import { GlowButton, Panel } from "../components/ui";
import { finalLinks, scorecard } from "../data/quest";
import type { ScoreLine } from "../data/quest";
import { sound } from "../lib/sound";

function ScoreRow({ line, index }: { line: ScoreLine; index: number }) {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef<number>(0);

  useEffect(() => {
    const delay = 600 + index * 450;
    const startTimer = window.setTimeout(() => {
      const start = performance.now();
      const dur = 1100;
      let lastTick = 0;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = line.score * eased;
        setValue(v);
        if (now - lastTick > 60) {
          sound.tally();
          lastTick = now;
        }
        if (t < 1) {
          raf.current = requestAnimationFrame(tick);
        } else {
          setDone(true);
        }
      };
      raf.current = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf.current);
    };
  }, [line.score, index]);

  return (
    <div className="relative">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-display text-sm font-semibold text-white">
          {line.label}
        </span>
        <span
          className="font-display text-sm font-bold tabular-nums"
          style={{ color: line.color }}
        >
          {Math.round(value)}
        </span>
      </div>
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: line.color, boxShadow: `0 0 12px ${line.color}` }}
        />
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-xs text-white/55">{line.note}</span>
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={done ? { scale: 1, rotate: 0 } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
          className="ml-2 grid h-6 w-6 shrink-0 place-items-center rounded-md font-pixel text-[10px]"
          style={{ color: line.color, background: `${line.color}22`, border: `1px solid ${line.color}` }}
        >
          {line.grade}
        </motion.span>
      </div>
      {done && <Burst color={line.color} count={8} />}
    </div>
  );
}

export default function FinalScreen({ onRestart }: { onRestart: () => void }) {
  const [showRank, setShowRank] = useState(false);

  useEffect(() => {
    sound.fanfare();
    const t = window.setTimeout(() => {
      setShowRank(true);
      sound.collect();
    }, 600 + scorecard.length * 450 + 1100);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden px-4 py-20 sm:py-24">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #a855f733 0%, transparent 55%), radial-gradient(90% 90% at 80% 110%, #22d3ee22 0%, transparent 50%), linear-gradient(180deg, #06060c 0%, #0a0a18 100%)",
        }}
      />
      <Particles color="#a855f7" density={80} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto mb-3 w-fit">
            <BeccaCharacter size={110} />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="gradient-text bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet bg-[length:200%_auto] animate-shimmer">
              Cursor is where the next generation of builders begins.
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-white/70 sm:text-lg">
            Here's how I'd help accelerate that future.
          </p>
        </motion.div>

        {/* Scorecard */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Panel accent="#a855f7" className="overflow-hidden">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="font-pixel text-[9px] uppercase tracking-widest text-neon-violet">
                  Final Results
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                  Why Becca Would Be a Strong Product Marketing Hire at Cursor
                </h2>
              </div>
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={showRank ? { scale: 1, rotate: 0 } : {}}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 text-center"
                style={{ borderColor: "#fbbf24", background: "#fbbf2418", boxShadow: "0 0 28px #fbbf2455" }}
              >
                <div>
                  <div className="font-pixel text-2xl text-neon-amber">S</div>
                  <div className="text-[8px] uppercase tracking-wide text-white/60">
                    Rank
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="space-y-5">
              {scorecard.map((line, i) => (
                <ScoreRow key={line.id} line={line} index={i} />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={showRank ? { opacity: 1 } : {}}
              className="mt-6 text-center font-display text-sm text-white/70"
            >
              A builder who markets to builders — already thinking like a Cursor
              growth strategist. 🚀
            </motion.p>
          </Panel>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {finalLinks.map((l) => (
            <GlowButton key={l.id} href={l.href} variant="primary">
              <span>{l.emoji}</span>
              {l.label}
            </GlowButton>
          ))}
          <GlowButton variant="violet" onClick={onRestart}>
            ↺ Restart Quest
          </GlowButton>
        </motion.div>

        <p className="mt-6 text-center text-xs text-white/35">
          Thanks for playing — let's build the future of Cursor together.
        </p>
      </div>
    </div>
  );
}
