interface CharacterProps {
  size?: number;
  className?: string;
}

// Original stylized vector character inspired by "Becca Meyer": a casual
// explorer/builder with dark brown hair and glasses. Drawn from scratch for a
// light background (no copyrighted assets).
export default function Character({ size = 160, className = "" }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={(size * 220) / 200}
      className={className}
      role="img"
      aria-label="Builder Becca, the explorer guide"
    >
      <defs>
        <linearGradient id="cq-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="cq-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b3b2a" />
          <stop offset="100%" stopColor="#3a2418" />
        </linearGradient>
      </defs>

      {/* soft shadow */}
      <ellipse cx="100" cy="210" rx="46" ry="7" fill="#0e0e12" opacity="0.08" />

      {/* legs */}
      <rect x="84" y="170" width="13" height="34" rx="6" fill="#2b3445" />
      <rect x="103" y="170" width="13" height="34" rx="6" fill="#2b3445" />
      {/* shoes */}
      <rect x="80" y="198" width="20" height="10" rx="5" fill="#0e0e12" />
      <rect x="100" y="198" width="20" height="10" rx="5" fill="#0e0e12" />

      {/* torso / casual jacket */}
      <path
        d="M64 150c0-22 16-36 36-36s36 14 36 36v18a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8z"
        fill="url(#cq-jacket)"
      />
      {/* inner tee */}
      <path d="M88 116h24l-4 40h-16z" fill="#f4f4f8" />
      {/* zipper */}
      <path d="M100 120v52" stroke="#3730a3" strokeWidth="2.5" />
      {/* builder badge */}
      <circle cx="123" cy="150" r="7" fill="#fbbf24" />
      <path d="M120 150l2.5 2.5 4-5" stroke="#0e0e12" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* arms */}
      <rect x="58" y="120" width="13" height="40" rx="6.5" fill="url(#cq-jacket)" />
      <rect x="129" y="120" width="13" height="40" rx="6.5" fill="url(#cq-jacket)" />
      <circle cx="64.5" cy="160" r="7" fill="#f0c4a4" />
      <circle cx="135.5" cy="160" r="7" fill="#f0c4a4" />

      {/* neck */}
      <rect x="92" y="100" width="16" height="20" rx="7" fill="#e7b393" />

      {/* hair back */}
      <path
        d="M58 78c0-26 18-46 42-46s42 20 42 46c0 16-4 28-8 34l-7-5c3-9 3-20 0-27-9 6-45 7-60-1-1 9-1 19 2 28l-7 5c-4-6-8-18-8-34z"
        fill="url(#cq-hair)"
      />

      {/* face */}
      <path
        d="M68 76c0-18 14-30 32-30s32 12 32 30-14 36-32 36-32-18-32-36z"
        fill="#f6cba6"
      />

      {/* cheeks */}
      <circle cx="80" cy="86" r="4.5" fill="#f2a78c" opacity="0.55" />
      <circle cx="120" cy="86" r="4.5" fill="#f2a78c" opacity="0.55" />

      {/* hair fringe */}
      <path
        d="M66 76c2-24 17-36 34-36s32 12 34 36c-8-11-19-15-25-14 3 4 4 8 3 12-4-8-11-12-21-12s-17 4-21 12c-1-4 0-8 3-12-6-1-17 3-25 14z"
        fill="url(#cq-hair)"
      />

      {/* eyebrows */}
      <path d="M76 76q8-4 15 0" stroke="#2a1c12" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M109 76q8-4 15 0" stroke="#2a1c12" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* glasses */}
      <g stroke="#1b1b22" strokeWidth="3" fill="#ffffff" fillOpacity="0.55">
        <rect x="72" y="80" width="21" height="17" rx="7" />
        <rect x="107" y="80" width="21" height="17" rx="7" />
      </g>
      <path d="M93 88h14" stroke="#1b1b22" strokeWidth="3" />
      <path d="M72 84l-7-2M128 84l7-2" stroke="#1b1b22" strokeWidth="3" strokeLinecap="round" />

      {/* eyes */}
      <circle cx="82.5" cy="89" r="3" fill="#2a1c12" />
      <circle cx="117.5" cy="89" r="3" fill="#2a1c12" />
      <circle cx="83.7" cy="87.8" r="1" fill="#fff" />
      <circle cx="118.7" cy="87.8" r="1" fill="#fff" />

      {/* nose */}
      <path d="M100 92v6l-3 2" stroke="#dd9a76" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* smile */}
      <path d="M89 103q11 9 22 0" stroke="#bd5a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
