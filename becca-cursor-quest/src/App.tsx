import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import NextBar from "./components/NextBar";
import SceneShell from "./components/SceneShell";
import WorldHud from "./components/WorldHud";
import { WORLDS, WORLD_ORDER } from "./data/quest";
import type { Scene } from "./data/quest";
import { sound } from "./lib/sound";
import FinalScreen from "./scenes/FinalScreen";
import TitleScreen from "./scenes/TitleScreen";
import World1 from "./scenes/World1";
import World2 from "./scenes/World2";
import World3 from "./scenes/World3";
import World4 from "./scenes/World4";
import World5 from "./scenes/World5";

const worldComponents = {
  world1: World1,
  world2: World2,
  world3: World3,
  world4: World4,
  world5: World5,
} as const;

export default function App() {
  const [scene, setScene] = useState<Scene>("title");
  const [fastMode, setFastMode] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [scene]);

  const start = useCallback((fast: boolean) => {
    sound.unlock();
    setFastMode(fast);
    setScene("world1");
  }, []);

  const goNext = useCallback(() => {
    sound.next();
    setScene((prev) => {
      const idx = WORLD_ORDER.indexOf(prev as Scene);
      if (idx === -1) return prev;
      if (idx === WORLD_ORDER.length - 1) return "final";
      return WORLD_ORDER[idx + 1];
    });
  }, []);

  const restart = useCallback(() => {
    sound.click();
    setScene("title");
  }, []);

  const toggleMute = useCallback(() => {
    setMuted(sound.toggleMuted());
  }, []);

  const isWorld = WORLD_ORDER.includes(scene as Scene);
  const worldMeta = WORLDS.find((w) => w.id === scene);
  const isLastWorld = scene === "world5";

  return (
    <main className="relative min-h-screen w-full bg-ink-900 text-white">
      {isWorld && (
        <WorldHud
          current={scene}
          fastMode={fastMode}
          muted={muted}
          onToggleMute={toggleMute}
          onRestart={restart}
        />
      )}

      <AnimatePresence mode="wait">
        {scene === "title" && (
          <TitleScreen key="title" onStart={start} />
        )}

        {isWorld && worldMeta && (
          <SceneShell key={scene} accent={worldMeta.accent}>
            {(() => {
              const WorldComp = worldComponents[scene as keyof typeof worldComponents];
              return <WorldComp fastMode={fastMode} />;
            })()}
          </SceneShell>
        )}

        {scene === "final" && (
          <FinalScreen key="final" onRestart={restart} />
        )}
      </AnimatePresence>

      {isWorld && (
        <NextBar
          onNext={goNext}
          label={isLastWorld ? "See My Scorecard" : "Next World"}
          variant={isLastWorld ? "violet" : "primary"}
          hint={
            fastMode
              ? "Hiring Manager Mode — one big idea per world."
              : "Explore this world, then continue your quest."
          }
        />
      )}
    </main>
  );
}
