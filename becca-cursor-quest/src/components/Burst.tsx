import { motion } from "framer-motion";

interface BurstProps {
  color?: string;
  count?: number;
}

// A one-shot radial particle burst (used on collect / reveal interactions).
export default function Burst({ color = "#fbbf24", count = 14 }: BurstProps) {
  const pieces = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {pieces.map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        // Deterministic per-index spread (keeps render pure).
        const dist = 60 + ((i * 37) % 40);
        return (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{ background: color, boxShadow: `0 0 10px ${color}` }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
              scale: 0.2,
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
