import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Particles from "./Particles";

interface SceneShellProps {
  accent: string;
  children: ReactNode;
  tint?: string; // secondary gradient tint
  particleDensity?: number;
}

// Full-screen themed backdrop shared by every world scene.
export default function SceneShell({
  accent,
  children,
  tint,
  particleDensity = 55,
}: SceneShellProps) {
  const t = tint ?? accent;
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 80% at 50% 0%, ${accent}22 0%, transparent 55%), radial-gradient(100% 90% at 80% 100%, ${t}1a 0%, transparent 50%), linear-gradient(180deg, #06060c 0%, #0a0a16 100%)`,
        }}
      />
      {/* perspective grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 grid-floor [mask-image:linear-gradient(to_top,black,transparent)]" />
      <Particles color={accent} density={particleDensity} />

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.02, y: -12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-28 pt-24 sm:px-6 sm:pt-28"
      >
        {children}
      </motion.div>
    </div>
  );
}
