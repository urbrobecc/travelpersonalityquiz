export type Scene =
  | "title"
  | "world1"
  | "world2"
  | "world3"
  | "world4"
  | "world5"
  | "final";

export const WORLD_ORDER: Scene[] = [
  "world1",
  "world2",
  "world3",
  "world4",
  "world5",
];

export interface WorldMeta {
  id: Scene;
  index: number;
  label: string;
  title: string;
  accent: string; // tailwind color hex
  emoji: string;
}

export const WORLDS: WorldMeta[] = [
  {
    id: "world1",
    index: 1,
    label: "The Applicant",
    title: "Meet Becca",
    accent: "#22d3ee",
    emoji: "🧭",
  },
  {
    id: "world2",
    index: 2,
    label: "Community Mode",
    title: "Growing the World's Best AI Builder Community",
    accent: "#a855f7",
    emoji: "🌐",
  },
  {
    id: "world3",
    index: 3,
    label: "Content Engine",
    title: "Content Users Actively Share",
    accent: "#fbbf24",
    emoji: "✨",
  },
  {
    id: "world4",
    index: 4,
    label: "PLG Kingdom",
    title: "Product-Led Growth Kingdom",
    accent: "#34d399",
    emoji: "📈",
  },
  {
    id: "world5",
    index: 5,
    label: "Cursor City 2030",
    title: "Cursor City 2030",
    accent: "#60a5fa",
    emoji: "🏙️",
  },
];

// ---------- WORLD 1 ----------
export const beccaIntro = {
  intro:
    "Hi, I'm Becca — a growth-minded product marketer who turns curious users into a thriving community.",
  highlights: [
    {
      icon: "🏢",
      title: "Enterprise SaaS",
      body: "Years positioning and launching B2B SaaS products that land with technical and executive buyers alike.",
    },
    {
      icon: "🤝",
      title: "Customer Success",
      body: "Built onboarding and lifecycle programs that turn first wins into long-term advocates.",
    },
    {
      icon: "🚀",
      title: "Revenue Growth",
      body: "Drove pipeline and expansion through campaigns tied directly to measurable revenue.",
    },
    {
      icon: "🤖",
      title: "AI & Technology",
      body: "A genuine builder at heart — I live in AI tools daily and love translating them for everyone.",
    },
  ],
  closing: "Let's explore what I'd build at Cursor.",
};

// ---------- WORLD 2 ----------
export interface Location {
  id: string;
  name: string;
  emoji: string;
  initiative: string;
  blurb: string;
  outcome: string;
  x: number; // % position on map
  y: number;
}

export const communityLocations: Location[] = [
  {
    id: "discord",
    name: "Discord Island",
    emoji: "🏝️",
    initiative: "Cursor Ambassador Program",
    blurb:
      "Recruit power users as regional ambassadors who host events, answer questions, and shape the roadmap.",
    outcome: "+40% weekly active community members",
    x: 22,
    y: 60,
  },
  {
    id: "reddit",
    name: "Reddit Mountain",
    emoji: "⛰️",
    initiative: "Weekly Community Challenges",
    blurb:
      "Themed build challenges with featured winners — turning lurkers into contributors every single week.",
    outcome: "5k+ shared builds per quarter",
    x: 50,
    y: 30,
  },
  {
    id: "x",
    name: "X Forest",
    emoji: "🌲",
    initiative: "Build-in-Public Campaigns",
    blurb:
      "Amplify creators shipping with Cursor, with reusable templates that make sharing progress effortless.",
    outcome: "3x organic reach on launches",
    x: 76,
    y: 56,
  },
  {
    id: "university",
    name: "University Village",
    emoji: "🏫",
    initiative: "University Outreach Program",
    blurb:
      "Student clubs, hackathon sponsorships, and curricula that make Cursor the default for the next generation.",
    outcome: "120 campus chapters in year one",
    x: 50,
    y: 78,
  },
];

export const communityFlywheel = [
  "Builders ship with Cursor",
  "They share their wins publicly",
  "New builders discover Cursor",
  "Community welcomes & levels them up",
];

// ---------- WORLD 3 ----------
export interface PowerUp {
  id: string;
  name: string;
  emoji: string;
  concept: string;
  example: string;
  color: string;
}

export const contentPowerUps: PowerUp[] = [
  {
    id: "founder",
    name: "Founder Stories",
    emoji: "🎙️",
    concept: "Short, honest founder narratives about building with AI.",
    example: '"From idea to IPO-ready in an editor" mini-doc series.',
    color: "#fbbf24",
  },
  {
    id: "spotlight",
    name: "Customer Spotlights",
    emoji: "🌟",
    concept: "Celebrate teams shipping faster with Cursor.",
    example: '"How Team X cut review time 60%" carousel + video.',
    color: "#f472b6",
  },
  {
    id: "tutorial",
    name: "Build Tutorials",
    emoji: "🛠️",
    concept: "Snackable, repeatable how-tos for real workflows.",
    example: '"Ship a feature in 10 minutes" YouTube + Shorts.',
    color: "#22d3ee",
  },
  {
    id: "creator",
    name: "Creator Partnerships",
    emoji: "🤝",
    concept: "Co-create with trusted dev & AI voices.",
    example: "Sponsored live-build streams with measurable CTAs.",
    color: "#a855f7",
  },
  {
    id: "success",
    name: "User Success Stories",
    emoji: "🏆",
    concept: "User-generated wins, reshared and rewarded.",
    example: '"#BuiltWithCursor" UGC of the week.',
    color: "#34d399",
  },
];

export const contentClosing = "Great products deserve great storytelling.";

// ---------- WORLD 4 ----------
export interface PlgSystem {
  id: string;
  name: string;
  emoji: string;
  detail: string;
  metricLabel: string;
  before: number;
  after: number;
  suffix: string;
}

export const plgSystems: PlgSystem[] = [
  {
    id: "firstwin",
    name: "First Win Onboarding",
    emoji: "🎯",
    detail: "Guide every new user to a real shipped result in minutes.",
    metricLabel: "Day-1 Activation",
    before: 34,
    after: 71,
    suffix: "%",
  },
  {
    id: "journeys",
    name: "Personalized User Journeys",
    emoji: "🧬",
    detail: "Tailor nudges by role: student, indie hacker, or enterprise dev.",
    metricLabel: "Feature Adoption",
    before: 41,
    after: 68,
    suffix: "%",
  },
  {
    id: "referral",
    name: "Referral Loops",
    emoji: "🔁",
    detail: "Reward users for bringing their team and friends along.",
    metricLabel: "Viral Coefficient",
    before: 0.7,
    after: 1.4,
    suffix: "x",
  },
  {
    id: "community",
    name: "Community-Led Activation",
    emoji: "💬",
    detail: "Pair newcomers with community mentors and starter quests.",
    metricLabel: "30-Day Retention",
    before: 48,
    after: 73,
    suffix: "%",
  },
  {
    id: "showcase",
    name: "Build Showcase Pages",
    emoji: "🖼️",
    detail: "Public, shareable pages that turn projects into marketing.",
    metricLabel: "Inbound Signups",
    before: 100,
    after: 260,
    suffix: "%",
  },
];

// ---------- WORLD 5 ----------
export interface District {
  id: string;
  name: string;
  emoji: string;
  vision: string;
  initiative: string;
  color: string;
}

export const cityDistricts: District[] = [
  {
    id: "creator",
    name: "Creator Tower",
    emoji: "🗼",
    initiative: "The Cursor Creator Economy",
    vision:
      "A monetized creator hub where the best builders teach, template, and earn — making Cursor the home of AI craft.",
    color: "#a855f7",
  },
  {
    id: "enterprise",
    name: "Enterprise District",
    emoji: "🏢",
    initiative: "Enterprise Trust & Scale",
    vision:
      "Security-first storytelling and champion programs that turn individual fans into org-wide standards.",
    color: "#22d3ee",
  },
  {
    id: "university",
    name: "University Campus",
    emoji: "🎓",
    initiative: "Cursor for the Next Generation",
    vision:
      "Every CS student learns to build with AI on Cursor — seeding a decade of loyal, fluent builders.",
    color: "#fbbf24",
  },
  {
    id: "startup",
    name: "Startup Alley",
    emoji: "🚀",
    initiative: "The Builder-to-Founder Pipeline",
    vision:
      "Programs that help solo builders become funded teams — with Cursor as their first and lasting tool.",
    color: "#34d399",
  },
];

// ---------- FAST MODE (Hiring Manager Mode) ----------
export interface FastBeat {
  scene: Scene;
  idea: string;
  metric: string;
  metricLabel: string;
  visual: string; // emoji visual
}

export const fastBeats: Record<Scene, FastBeat | null> = {
  title: null,
  world1: {
    scene: "world1",
    idea: "A product marketer who blends enterprise SaaS rigor with builder empathy.",
    metric: "10+ yrs",
    metricLabel: "SaaS growth & CS",
    visual: "🧭",
  },
  world2: {
    scene: "world2",
    idea: "Launch a Cursor Ambassador Program to scale community led by power users.",
    metric: "+40%",
    metricLabel: "weekly active members",
    visual: "🌐",
  },
  world3: {
    scene: "world3",
    idea: "Build a content engine fueled by user success stories people reshare.",
    metric: "3x",
    metricLabel: "organic launch reach",
    visual: "✨",
  },
  world4: {
    scene: "world4",
    idea: "Re-architect onboarding around a fast First Win to drive activation.",
    metric: "34% → 71%",
    metricLabel: "day-1 activation",
    visual: "📈",
  },
  world5: {
    scene: "world5",
    idea: "Make Cursor the default for the next generation of builders by 2030.",
    metric: "120",
    metricLabel: "campus chapters / yr",
    visual: "🏙️",
  },
  final: null,
};

// ---------- SCORECARD ----------
export interface ScoreLine {
  id: string;
  label: string;
  score: number; // out of 100
  grade: string;
  note: string;
  color: string;
}

export const scorecard: ScoreLine[] = [
  {
    id: "community",
    label: "Community Growth",
    score: 96,
    grade: "S",
    note: "Ambassador-led flywheel across every platform builders live on.",
    color: "#a855f7",
  },
  {
    id: "content",
    label: "Content Strategy",
    score: 93,
    grade: "S",
    note: "Story-driven content engine built for shares, not impressions.",
    color: "#fbbf24",
  },
  {
    id: "plg",
    label: "Product-Led Growth",
    score: 94,
    grade: "S",
    note: "First-win onboarding and loops that compound activation.",
    color: "#34d399",
  },
  {
    id: "ai",
    label: "AI Adoption",
    score: 92,
    grade: "S",
    note: "Daily AI builder who translates power into approachable value.",
    color: "#22d3ee",
  },
  {
    id: "empathy",
    label: "Builder Empathy",
    score: 98,
    grade: "S",
    note: "Markets to builders like one of them — because she is one.",
    color: "#f472b6",
  },
];

export const finalLinks = [
  { id: "resume", label: "View Resume", emoji: "📄", href: "#resume" },
  {
    id: "linkedin",
    label: "LinkedIn",
    emoji: "💼",
    href: "https://www.linkedin.com",
  },
  {
    id: "schedule",
    label: "Schedule a Conversation",
    emoji: "📅",
    href: "#schedule",
  },
];
