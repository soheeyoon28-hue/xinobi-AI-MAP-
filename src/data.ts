import { TopicDef, TopicProgress, SavedSpecimen, FamTraits, MatchedFam, FeedItem, VisitorFootprint, GrowthSnapshot } from "./types";

export const TOPIC_LIST: TopicDef[] = [
  // Identity Wing
  {
    id: "About Me",
    label: "About Me",
    sublabel: "my story",
    iconName: "user",
    color: "#FFD8D8", // Blush Pink
    wing: "Identity Wing"
  },
  {
    id: "MBTI & Personality",
    label: "MBTI & Personality",
    sublabel: "the way I am",
    iconName: "brain",
    color: "#E5E1FF", // Soft Lavender
    wing: "Identity Wing"
  },
  {
    id: "Aesthetic",
    label: "Aesthetic",
    sublabel: "my visual world",
    iconName: "sparkles",
    color: "#E2F6FF", // Sky Blue
    wing: "Identity Wing"
  },
  {
    id: "Hidden Pieces",
    label: "Hidden Pieces",
    sublabel: "not ready to share",
    iconName: "lock",
    color: "#F6E2FF", // Soft Violet
    wing: "Identity Wing"
  },

  // Values Wing
  {
    id: "Core Values",
    label: "Core Values",
    sublabel: "what matters",
    iconName: "heart",
    color: "#FFE8E2", // Warm Coral
    wing: "Values Wing"
  },
  {
    id: "Favorite Quotes",
    label: "Favorite Quotes",
    sublabel: "words that stay",
    iconName: "quote",
    color: "#FFFCE2", // Soft Butter Yellow
    wing: "Values Wing"
  },
  {
    id: "Gratitude List",
    label: "Gratitude List",
    sublabel: "little things, big meaning",
    iconName: "flower",
    color: "#E6FAD7", // Pale Green/Sage
    wing: "Values Wing"
  },
  {
    id: "Dreams & Goals",
    label: "Dreams & Goals",
    sublabel: "where I'm going",
    iconName: "star",
    color: "#FFEAF8", // Pastel Magenta
    wing: "Values Wing"
  },

  // Story Wing
  {
    id: "Childhood Memories",
    label: "Childhood Memories",
    sublabel: "the early me",
    iconName: "teddy",
    color: "#FFF1D4", // Soft Orange
    wing: "Story Wing"
  },
  {
    id: "Family",
    label: "Family",
    sublabel: "my safe place",
    iconName: "home",
    color: "#FFE2E2", // Soft Red
    wing: "Story Wing"
  },
  {
    id: "Best Friends",
    label: "Best Friends",
    sublabel: "my people",
    iconName: "users",
    color: "#E1FFE5", // Soft Mint
    wing: "Story Wing"
  },
  {
    id: "Growth Moments",
    label: "Growth Moments",
    sublabel: "lessons learned",
    iconName: "sprout",
    color: "#E1FFF7", // Pale Turquoise
    wing: "Story Wing"
  },

  // Taste & Routine Wing
  {
    id: "Fashion Style",
    label: "Fashion Style",
    sublabel: "how I express myself",
    iconName: "shirt",
    color: "#FFF5E2", // Creamy Yellow
    wing: "Taste & Routine Wing"
  },
  {
    id: "Music Taste",
    label: "Music Taste",
    sublabel: "what I listen to",
    iconName: "music",
    color: "#E2E9FF", // Periwinkle
    wing: "Taste & Routine Wing"
  },
  {
    id: "Mood Board",
    label: "Mood Board",
    sublabel: "my vibes",
    iconName: "cloud",
    color: "#EAF2F8", // Pale Steel
    wing: "Taste & Routine Wing"
  },
  {
    id: "Daily Routine",
    label: "Daily Routine",
    sublabel: "my habits",
    iconName: "clock",
    color: "#F6FCE2", // Lime Ice
    wing: "Taste & Routine Wing"
  },
  {
    id: "2000s Movies",
    label: "2000s Movies",
    sublabel: "my nostalgic favorites",
    iconName: "film",
    color: "#FFE9D2", // Peach
    wing: "Taste & Routine Wing"
  },
  {
    id: "Romantic Comedies",
    label: "Romantic Comedies",
    sublabel: "my happy place",
    iconName: "heart-pulse",
    color: "#FFE2EE", // Candy Pink
    wing: "Taste & Routine Wing"
  },
  {
    id: "Books & Authors",
    label: "Books & Authors",
    sublabel: "stories that inspire",
    iconName: "book-open",
    color: "#EFE2FF", // Lavender Mist
    wing: "Taste & Routine Wing"
  },

  // Growth & Future Wing
  {
    id: "Research & Ideas",
    label: "Research & Ideas",
    sublabel: "things I'm curious about",
    iconName: "search",
    color: "#E2FDFE", // Pale Cyan
    wing: "Growth & Future Wing"
  },
  {
    id: "Experiments & Projects",
    label: "Experiments & Projects",
    sublabel: "love for exploration",
    iconName: "flask",
    color: "#E4ECEF", // Sage Grey
    wing: "Growth & Future Wing"
  },
  {
    id: "Challenges I've Overcome",
    label: "Challenges I've Overcome",
    sublabel: "proud of myself",
    iconName: "mountain",
    color: "#E2E5FF", // Slate Lavender
    wing: "Growth & Future Wing"
  },
  {
    id: "Future Vision",
    label: "Future Vision",
    sublabel: "the me I'm becoming",
    iconName: "eye",
    color: "#FFE2FA", // Soft Violet Pink
    wing: "Growth & Future Wing"
  },
  {
    id: "Self-Care List",
    label: "Self-Care List",
    sublabel: "how I recharge",
    iconName: "sparkle",
    color: "#EBFCEE", // Light Mint
    wing: "Growth & Future Wing"
  }
];

export const INITIAL_PROGRESS: TopicProgress[] = [
  {
    topicId: "About Me",
    explored: true,
    isPublic: true,
    growthStage: "Bloom",
    disclosureCount: 3,
    summary: "You are a thoughtful creator who loves visual journaling, cozy gaming, and quiet rainy afternoons. You find peace in slow living and high-quality aesthetic designs.",
    highlights: ["I seek magic in quiet everyday moments, like steam rising from coffee.", "Slow, creative spaces feel like home to me."],
    lastActivity: "2026-07-04"
  },
  {
    topicId: "Fashion Style",
    explored: true,
    isPublic: true,
    growthStage: "Sprout",
    disclosureCount: 1,
    summary: "You appreciate 'quiet luxury' mixed with 90s vintage and street-wear comfort. You lean heavily toward earth tones and high-quality relaxed silhouettes.",
    highlights: ["My style blurs the line between casual comfort and vintage elegance.", "Comfort first, but with clear intentional shapes."],
    lastActivity: "2026-07-04"
  },
  {
    topicId: "Core Values",
    explored: true,
    isPublic: false,
    growthStage: "Bloom",
    disclosureCount: 4,
    summary: "For you, authenticity, kindness, and deep continuous growth are non-negotiable. You prefer cultivating a few strong, loyal bonds over shallow social networks.",
    highlights: ["I'd rather have one friend who understands my silences than ten who only know my jokes.", "Growth isn't about achievement; it's about expanding your capacity for empathy."],
    lastActivity: "2026-07-05"
  },
  {
    topicId: "Music Taste",
    explored: true,
    isPublic: true,
    growthStage: "Seed",
    disclosureCount: 1,
    summary: "Your soul is anchored in indie folk, warm acoustic sessions, and dreamy lofi beats. Music is a secret environment for introspection.",
    highlights: ["Lofi beats are my background soundtrack, but slow acoustic folk is where my heart rests."],
    lastActivity: "2026-07-06"
  }
];

// Initialize remaining as untouched
export const getFullInitialProgress = (): TopicProgress[] => {
  const map = new Map<string, TopicProgress>();
  INITIAL_PROGRESS.forEach((p) => map.set(p.topicId, p));
  
  return TOPIC_LIST.map((t) => {
    if (map.has(t.id)) {
      return map.get(t.id)!;
    }
    return {
      topicId: t.id,
      explored: false,
      isPublic: false,
      growthStage: "Seed",
      disclosureCount: 0,
      highlights: [],
      lastActivity: new Date().toISOString()
    };
  });
};

export const INITIAL_SAVED_SPECIMENS: SavedSpecimen[] = [
  {
    id: "save-1",
    topicId: "Fashion Style",
    title: "Minimal Styling & Earth Tones",
    username: "@clara",
    avatarColor: "#E2F6FF",
    memo: "Love how they define 'quiet luxury'. Saved this to benchmark their minimal styling tips for my autumn wardrobe.",
    summary: "Believes in simple Capsule Wardrobes, prioritizing natural fibers, earth tones, and timeless accessories that can be reworn endlessly.",
    highlights: ["Investing in pieces that last 10 years rather than 10 weeks is a form of self-respect."],
    savedAt: "2026-07-04"
  },
  {
    id: "save-2",
    topicId: "Childhood Memories",
    title: "Summer Rain Catching",
    username: "@space_traveler",
    avatarColor: "#FFEAF8",
    memo: "This memory is so cozy. It reminds me of sitting on the porch at my grandmother's place in August.",
    summary: "Recalls the serene joy of standing on a covered patio during monsoons, listening to thunder while drinking hot barley tea.",
    highlights: ["There is nothing more sacred than the smell of petrichor on warm asphalt."],
    savedAt: "2026-07-05"
  }
];

export const INITIAL_TRAITS: FamTraits = {
  inquisitive: 8,
  empathetic: 9,
  selective: 7,
  connected: 4,
  reflective: 9,
  expressive: 6
};

export const INITIAL_FEED: FeedItem[] = [
  {
    id: "feed-1",
    username: "@milo",
    famName: "Dewdrop FAM",
    avatarColor: "#E1FFE5",
    topicId: "Books & Authors",
    badgeTitle: "The Magical Realism Leaf",
    summary: "Discovered a deep resonance with Haruki Murakami and Gabriel Garcia Marquez. Milo builds slow, whimsical worlds in their imagination.",
    quote: "Sometimes finding a library book is like finding a doorway that only opens for you.",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-2",
    username: "@clara",
    famName: "Linen-Cloth FAM",
    avatarColor: "#E2F6FF",
    topicId: "Fashion Style",
    badgeTitle: "Quiet Luxury Sprout",
    summary: "Focused on capsule wardrobe curation and sustainable fibers. Enjoys styling olive greens and soft warm cream knits.",
    quote: "Investing in pieces that last 10 years rather than 10 weeks is a form of self-respect.",
    timestamp: "5 hours ago"
  },
  {
    id: "feed-3",
    username: "@zen_bloom",
    famName: "Moss-Garden FAM",
    avatarColor: "#F6FCE2",
    topicId: "Gratitude List",
    badgeTitle: "Little Wonders Crystal",
    summary: "Finds peace in the quiet alignment of tea ceremony rituals, moss gardens, and handwriting letters with pilot gel pens.",
    quote: "The tea steam carries today's worries up to the clouds where they turn back into rain.",
    timestamp: "1 day ago"
  }
];

export const INITIAL_MATCHES: MatchedFam[] = [
  {
    id: "match-1",
    username: "@clara",
    famName: "Linen-Cloth FAM",
    avatarColor: "#E2F6FF",
    traits: {
      inquisitive: 7,
      empathetic: 10,
      selective: 8,
      connected: 5,
      reflective: 9,
      expressive: 7
    },
    overlapHighlights: [
      "Both value slow aesthetic curation",
      "Shared alignment on 'Fashion Style'",
      "High empathy match: both of your FAMs prioritize high reflective introspection"
    ]
  },
  {
    id: "match-2",
    username: "@milo",
    famName: "Dewdrop FAM",
    avatarColor: "#E1FFE5",
    traits: {
      inquisitive: 9,
      empathetic: 7,
      selective: 6,
      connected: 6,
      reflective: 10,
      expressive: 5
    },
    overlapHighlights: [
      "Extremely reflective matching (10/10 & 9/10)",
      "Curiosity match: Shared fascination with books and stories",
      "Both FAMs are quiet listeners"
    ]
  }
];

export const INITIAL_FOOTPRINTS: VisitorFootprint[] = [
  {
    id: "foot-1",
    username: "@clara",
    avatarColor: "#E2F6FF",
    timeAgo: "23 mins ago",
    famReaction: "🌸 left a flower petal"
  },
  {
    id: "foot-2",
    username: "@zen_bloom",
    avatarColor: "#F6FCE2",
    timeAgo: "2 hours ago",
    famReaction: "🍃 left a mint leaf"
  },
  {
    id: "foot-3",
    username: "@milo",
    avatarColor: "#E1FFE5",
    timeAgo: "4 hours ago",
    famReaction: "⭐ sent a stardust sparkle"
  }
];

export const GROWTH_TIMELINE: GrowthSnapshot[] = [
  {
    date: "Jun 20, 2026",
    stage: "Seed",
    summary: "Your FAM was first planted in the fertile ground of Xinobi. Initial conversations explored fundamental preferences and early childhood pets.",
    traits: { inquisitive: 5, empathetic: 5, selective: 5, connected: 5, reflective: 5, expressive: 5 }
  },
  {
    date: "Jun 30, 2026",
    stage: "Sprout",
    summary: "After exploring childhood memories and fashion choices, your FAM grew its first dual sprout. It started reflecting high empathy and reflective traits.",
    traits: { inquisitive: 6, empathetic: 8, selective: 5, connected: 4, reflective: 7, expressive: 5 }
  },
  {
    date: "Jul 05, 2026",
    stage: "Bloom",
    summary: "With core values fully integrated, your character card officially bloomed. It took on the 'Cosmic-Mix FAM' designation, with beautiful lavender shades.",
    traits: { inquisitive: 8, empathetic: 9, selective: 7, connected: 4, reflective: 9, expressive: 6 }
  }
];
