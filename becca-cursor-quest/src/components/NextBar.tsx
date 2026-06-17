import { motion } from "framer-motion";
import { GlowButton } from "./ui";

interface NextBarProps {
  onNext: () => void;
  label?: string;
  hint?: string;
  variant?: "primary" | "amber" | "violet";
}

// Fixed bottom action bar with the signature "Next World" button.
export default function NextBar({
  onNext,
  label = "Next World",
  hint,
  variant = "primary",
}: NextBarProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink-800/80 px-4 py-3 backdrop-blur-md"
      >
        <p className="hidden text-xs text-white/50 sm:block">
          {hint ?? "Explore the world, then continue your quest."}
        </p>
        <GlowButton variant={variant} onClick={onNext} className="ml-auto">
          {label}
          <span aria-hidden>→</span>
        </GlowButton>
      </motion.div>
    </div>
  );
}
