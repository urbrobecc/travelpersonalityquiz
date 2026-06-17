"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import Background from "./Background";
import NextWorldButton from "./NextWorldButton";
import WorldMapBar from "./WorldMapBar";
import TitleScreen from "./worlds/TitleScreen";
import World1 from "./worlds/World1";
import World2 from "./worlds/World2";
import World3 from "./worlds/World3";
import World4 from "./worlds/World4";
import World5 from "./worlds/World5";
import { WORLDS, WORLD_IDS } from "@/data/worlds";
import type { SceneId } from "@/data/worlds";
import { firePop } from "@/lib/confetti";
import { sound } from "@/lib/sound";

export default function Game() {
  const [scene, setScene] = useState<SceneId>("title");
  const [muted, setMuted] = useState(false);

  const isWorld = WORLD_IDS.includes(scene);
  const currentIndex = isWorld ? WORLDS.findIndex((w) => w.id === scene) + 1 : 1;
  const accent = isWorld ? WORLDS[currentIndex - 1].accent : "#6366f1";

  const start = useCallback(() => {
    setScene("world1");
  }, []);

  const restart = useCallback(() => {
    sound.click();
    setScene("title");
  }, []);

  const goNext = useCallback(() => {
    const idx = WORLD_IDS.indexOf(scene);
    if (idx === -1 || idx >= WORLD_IDS.length - 1) return;
    sound.jump();
    firePop(0.5, 0.78, WORLDS[idx].accent);
    setScene(WORLD_IDS[idx + 1]);
  }, [scene]);

  const toggleMute = useCallback(() => {
    setMuted(sound.toggle());
  }, []);

  // hide the bottom button on the final world (it has its own replay CTA)
  const showNext = isWorld && scene !== "world5";

  return (
    <main className="relative min-h-screen w-full">
      <Background accent={accent} />

      {isWorld && (
        <WorldMapBar
          currentIndex={currentIndex}
          muted={muted}
          onToggleMute={toggleMute}
          onRestart={restart}
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {scene === "title" && <TitleScreen onStart={start} />}
          {scene === "world1" && <World1 />}
          {scene === "world2" && <World2 />}
          {scene === "world3" && <World3 />}
          {scene === "world4" && <World4 />}
          {scene === "world5" && <World5 onRestart={restart} />}
        </motion.div>
      </AnimatePresence>

      {showNext && (
        <NextWorldButton
          onNext={goNext}
          label="Next World"
          accent={accent}
        />
      )}
    </main>
  );
}
