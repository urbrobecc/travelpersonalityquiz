"use client";

import { motion } from "framer-motion";

// Light, playful backdrop: white canvas, soft dotted texture, and a couple of
// gently floating accent blobs tinted by the active world.
export default function Background({ accent }: { accent: string }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white">
      <div className="absolute inset-0 dot-grid opacity-70" />
      <motion.div
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl"
        style={{ background: `${accent}22` }}
        animate={{ y: [0, 24, 0], x: [0, 16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-28 -right-16 h-96 w-96 rounded-full blur-3xl"
        style={{ background: `${accent}1a` }}
        animate={{ y: [0, -28, 0], x: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* faint floating shapes for game feel */}
      <motion.div
        className="absolute left-[12%] top-[22%] text-3xl opacity-20"
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        ✦
      </motion.div>
      <motion.div
        className="absolute right-[14%] top-[30%] text-2xl opacity-20"
        animate={{ y: [0, 16, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        ●
      </motion.div>
    </div>
  );
}
