import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import FastWorld from "../components/FastWorld";
import { Panel, Pill, WorldTag } from "../components/ui";
import { WORLDS, plgSystems } from "../data/quest";
import type { PlgSystem } from "../data/quest";
import { sound } from "../lib/sound";

const world = WORLDS[3];

function format(value: number, suffix: string) {
  if (suffix === "x") return `${value.toFixed(1)}x`;
  return `${Math.round(value)}${suffix}`;
}

function SystemRow({ sys, index }: { sys: PlgSystem; index: number }) {
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(sys.before);
  const raf = useRef<number>(0);

  const activate = () => {
    if (active) return;
    setActive(true);
    sound.reveal();
    const start = performance.now();
    const dur = 900;
    const from = sys.before;
    const to = sys.after;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + (to - from) * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const pct = Math.min(
    100,
    ((value - sys.before) / (sys.after - sys.before)) * 100
  );

  return (
    <motion.button
      type="button"
      onMouseEnter={() => sound.hover()}
      onClick={activate}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className="w-full rounded-xl border p-4 text-left transition-colors"
      style={{
        borderColor: active ? world.accent : "rgba(255,255,255,0.1)",
        background: active ? `${world.accent}12` : "rgba(16,16,31,0.6)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{sys.emoji}</span>
          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              {sys.name}
            </h3>
            <p className="text-xs text-white/55">{sys.detail}</p>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div
            className="font-display text-xl font-bold tabular-nums"
            style={{ color: active ? world.accent : "rgba(255,255,255,0.5)" }}
          >
            {format(value, sys.suffix)}
          </div>
          <div className="text-[10px] uppercase tracking-wide text-white/40">
            {sys.metricLabel}
          </div>
        </div>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-[width] duration-100"
          style={{ width: `${pct}%`, background: world.accent }}
        />
      </div>
      {!active && (
        <p className="mt-2 text-[10px] text-white/35">
          Click to activate this system →
        </p>
      )}
    </motion.button>
  );
}

export default function World4({ fastMode }: { fastMode: boolean }) {
  if (fastMode) return <FastWorld world={world} />;

  return (
    <div className="flex flex-1 flex-col">
      <WorldTag index={world.index} label={world.label} accent={world.accent} />
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        Product-Led Growth Kingdom
      </h2>
      <p className="mt-2 text-sm text-white/60">
        Activate each system and watch the mock metrics climb.
      </p>

      <div className="mt-6 flex flex-1 flex-col gap-5 lg:flex-row">
        <div className="flex flex-1 flex-col gap-3">
          {plgSystems.map((sys, i) => (
            <SystemRow key={sys.id} sys={sys} index={i} />
          ))}
        </div>

        <Panel accent={world.accent} className="lg:w-72">
          <Pill color={world.accent}>📈 Why It Compounds</Pill>
          <p className="mt-3 text-sm text-white/70">
            Activation, personalization, referral, community, and showcase loops
            stack — each one feeds the next, turning a single first win into a
            self-reinforcing growth engine.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            {[
              ["Activation", "🎯"],
              ["Retention", "💎"],
              ["Referral", "🔁"],
              ["Expansion", "🌱"],
            ].map(([k, e], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
              >
                <span className="text-white/70">{e} {k}</span>
                <span style={{ color: world.accent }}>▲</span>
              </motion.div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
