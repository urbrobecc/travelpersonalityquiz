import { motion } from "framer-motion";

interface BeccaProps {
  size?: number;
  className?: string;
  float?: boolean;
}

// Original stylized vector portrait of "Becca" — a female explorer guide with
// dark hair, glasses, and a modern professional look. Drawn from scratch (no
// copyrighted assets).
export default function BeccaCharacter({
  size = 160,
  className = "",
  float = true,
}: BeccaProps) {
  return (
    <motion.div
      className={className}
      animate={float ? { y: [0, -8, 0] } : undefined}
      transition={
        float ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : undefined
      }
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        role="img"
        aria-label="Becca, the explorer guide"
      >
        <defs>
          <radialGradient id="becca-halo" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="becca-jacket" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5b7" />
            <stop offset="100%" stopColor="#0b7c8c" />
          </linearGradient>
          <linearGradient id="becca-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b2f3a" />
            <stop offset="100%" stopColor="#231b22" />
          </linearGradient>
        </defs>

        {/* glow halo */}
        <circle cx="100" cy="92" r="92" fill="url(#becca-halo)" />

        {/* shoulders / explorer jacket */}
        <path
          d="M44 196c0-30 25-50 56-50s56 20 56 50z"
          fill="url(#becca-jacket)"
        />
        {/* collar */}
        <path d="M82 150l18 16 18-16-8 24h-20z" fill="#0b6675" />
        {/* inner top */}
        <path d="M90 150h20l-3 22h-14z" fill="#e8e8f0" />
        {/* explorer badge / compass pin */}
        <circle cx="128" cy="176" r="7" fill="#fbbf24" />
        <path
          d="M128 171l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"
          fill="#0b7c8c"
        />

        {/* neck */}
        <rect x="92" y="120" width="16" height="26" rx="7" fill="#e9b899" />

        {/* hair back */}
        <path
          d="M54 96c0-30 20-54 46-54s46 24 46 54c0 18-6 30-10 36l-8-6c4-10 4-22 0-30-8 6-50 8-66-2-2 12-2 24 2 32l-8 6c-4-6-10-18-10-36z"
          fill="url(#becca-hair)"
        />

        {/* face */}
        <path
          d="M66 92c0-20 15-34 34-34s34 14 34 34-15 40-34 40-34-20-34-40z"
          fill="#f0c0a0"
        />

        {/* cheeks */}
        <circle cx="79" cy="104" r="5" fill="#f3a98e" opacity="0.55" />
        <circle cx="121" cy="104" r="5" fill="#f3a98e" opacity="0.55" />

        {/* hair front fringe */}
        <path
          d="M64 90c2-26 18-40 36-40s34 14 36 40c-8-12-20-16-26-15 3 4 4 9 3 13-4-9-12-13-22-13s-19 5-22 14c-1-5 0-10 3-14-6-1-18 3-26 15z"
          fill="url(#becca-hair)"
        />

        {/* eyebrows */}
        <path d="M76 92q8-5 16 0" stroke="#2a2026" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M108 92q8-5 16 0" stroke="#2a2026" strokeWidth="2.4" fill="none" strokeLinecap="round" />

        {/* glasses */}
        <g stroke="#10101f" strokeWidth="3" fill="rgba(255,255,255,0.12)">
          <rect x="72" y="97" width="22" height="18" rx="7" />
          <rect x="106" y="97" width="22" height="18" rx="7" />
        </g>
        <path d="M94 105h12" stroke="#10101f" strokeWidth="3" />
        <path d="M72 102l-8-2M128 102l8-2" stroke="#10101f" strokeWidth="3" strokeLinecap="round" />

        {/* eyes */}
        <circle cx="83" cy="106" r="3" fill="#2a2026" />
        <circle cx="117" cy="106" r="3" fill="#2a2026" />
        <circle cx="84.2" cy="104.8" r="1" fill="#fff" />
        <circle cx="118.2" cy="104.8" r="1" fill="#fff" />

        {/* nose */}
        <path d="M100 110v6l-3 2" stroke="#d99877" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* friendly smile */}
        <path
          d="M89 122q11 9 22 0"
          stroke="#b85c4e"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
