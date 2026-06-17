export type SceneId =
  | "title"
  | "world1"
  | "world2"
  | "world3"
  | "world4"
  | "world5";

export interface WorldMeta {
  id: SceneId;
  index: number;
  name: string;
  theme: string;
  accent: string;
  soft: string; // soft tint background
  emoji: string;
}

export const WORLDS: WorldMeta[] = [
  {
    id: "world1",
    index: 1,
    name: "Meet Builder Becca",
    theme: "The origin story",
    accent: "#6366f1",
    soft: "#eef0ff",
    emoji: "🧭",
  },
  {
    id: "world2",
    index: 2,
    name: "Community Engine",
    theme: "Turn users into heroes",
    accent: "#f43f5e",
    soft: "#ffeef1",
    emoji: "🦸",
  },
  {
    id: "world3",
    index: 3,
    name: "Cursor Olympics",
    theme: "Make building fun",
    accent: "#f59e0b",
    soft: "#fff6e6",
    emoji: "🏅",
  },
  {
    id: "world4",
    index: 4,
    name: "Build In Public Machine",
    theme: "#30DaysOfCursor",
    accent: "#10b981",
    soft: "#e8fbf3",
    emoji: "📈",
  },
  {
    id: "world5",
    index: 5,
    name: "Cursor Everywhere",
    theme: "100 Things Built With Cursor",
    accent: "#8b5cf6",
    soft: "#f3eeff",
    emoji: "🌍",
  },
];

export const WORLD_IDS: SceneId[] = WORLDS.map((w) => w.id);

// ---------- WORLD 1 ----------
export const world1 = {
  obstacles: [
    { label: "Generic Marketing", emoji: "📋" },
    { label: "Corporate Playbooks", emoji: "🏢" },
    { label: "Overthinking", emoji: "🌀" },
  ],
  message: "Hi Cursor team. Instead of telling you what I'd do here, I built it.",
};

// ---------- WORLD 2 ----------
export const world2 = {
  initiative: "Built With Cursor",
  cards: [
    {
      emoji: "🎥",
      title: "Creator Spotlights",
      body: "Weekly features on real builders shipping real things with Cursor.",
    },
    {
      emoji: "📱",
      title: "Short Videos",
      body: "Snackable 30-second \u201cwatch me build it\u201d clips made for sharing.",
    },
    {
      emoji: "💬",
      title: "Community Storytelling",
      body: "User journeys, not ad copy — the community tells the story for us.",
    },
  ],
  message: "Cursor doesn't need more ads. It needs more heroes.",
};

// ---------- WORLD 3 ----------
export const world3 = {
  competitions: [
    { emoji: "⚙️", title: "Best AI Workflow", tag: "Skill" },
    { emoji: "🤪", title: "Weirdest App", tag: "Chaos" },
    { emoji: "🛠️", title: "Most Useful App", tag: "Impact" },
    { emoji: "😂", title: "Funniest Build", tag: "Joy" },
  ],
  message: "People don't just want tools. They want games, status, and belonging.",
};

// ---------- WORLD 4 ----------
export const world4 = {
  hashtag: "#30DaysOfCursor",
  leaderboard: [
    { rank: 1, name: "@maya.builds", streak: 30, points: 4820 },
    { rank: 2, name: "@devon_ships", streak: 28, points: 4510 },
    { rank: 3, name: "@priya.codes", streak: 27, points: 4390 },
    { rank: 4, name: "@theo_makes", streak: 24, points: 3980 },
    { rank: 5, name: "@lena.exe", streak: 21, points: 3640 },
  ],
  message: "The best marketing is watching someone become a builder.",
};

// ---------- WORLD 5 ----------
export const world5 = {
  examples: [
    { emoji: "⛳", title: "Golf booking agent" },
    { emoji: "🥾", title: "Hiking planner" },
    { emoji: "💒", title: "Wedding seating chart" },
    { emoji: "🚀", title: "Startup MVP" },
  ],
  message: "Cursor isn't selling software. Cursor is creating builders.",
  flag: "Built by Becca Meyer | Future PMM @ Cursor",
};
