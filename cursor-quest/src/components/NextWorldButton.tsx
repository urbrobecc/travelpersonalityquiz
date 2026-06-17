"use client";

import { motion } from "framer-motion";
import { sound } from "@/lib/sound";

export default function NextWorldButton({
  onNext,
  label,
  accent,
}: {
  onNext: () => void;
  label: string;
  accent: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-5 sm:pb-7">
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => sound.hover()}
        onClick={onNext}
        className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-display text-base font-bold text-white shadow-[0_16px_40px_-12px_rgba(15,15,30,0.55)]"
        style={{ background: accent }}
      >
        {label}
        <motion.span
          aria-hidden
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          →
        </motion.span>
      </motion.button>
    </div>
  );
}
