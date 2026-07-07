export type TopicId =
  | "About Me"
  | "Core Values"
  | "Childhood Memories"
  | "Family"
  | "Best Friends"
  | "MBTI & Personality"
  | "Fashion Style"
  | "Aesthetic"
  | "Music Taste"
  | "Dreams & Goals"
  | "Mood Board"
  | "Daily Routine"
  | "Self-Care List"
  | "Favorite Quotes"
  | "2000s Movies"
  | "Romantic Comedies"
  | "Books & Authors"
  | "Research & Ideas"
  | "Experiments & Projects"
  | "Gratitude List"
  | "Growth Moments"
  | "Challenges I've Overcome"
  | "Future Vision"
  | "Hidden Pieces";

export type GrowthStage = "Seed" | "Sprout" | "Bloom" | "Fruit" | "Crystal";

export interface TopicDef {
  id: TopicId;
  label: string;
  sublabel: string;
  iconName: string; // e.g. "heart", "book", "music"
  color: string;    // pastel hex/class
  wing: "Identity Wing" | "Values Wing" | "Story Wing" | "Taste & Routine Wing" | "Growth & Future Wing";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "fam";
  text: string;
  timestamp: string;
}

export interface QuickReply {
  id: string;
  text: string;
  insight: string;
  resonance?: string; // e.g., "Deep Spark" or "High Match"
}

export interface TopicProgress {
  topicId: TopicId;
  explored: boolean;
  isPublic: boolean;
  growthStage: GrowthStage;
  disclosureCount: number; // progressive conversation progress
  summary?: string; // summary of insights
  highlights: string[]; // user approved highlight quotes
  lastActivity: string; // ISO date string
}

export interface SavedSpecimen {
  id: string;
  topicId: TopicId;
  title: string;
  username: string; // e.g. "@clara"
  avatarColor: string;
  memo: string; // why saved
  summary: string;
  highlights: string[];
  savedAt: string;
}

export interface FamTraits {
  inquisitive: number; // 0 to 10
  empathetic: number;
  selective: number;
  connected: number;
  reflective: number;
  expressive: number;
}

export interface MatchedFam {
  id: string;
  username: string;
  famName: string;
  avatarColor: string;
  traits: FamTraits;
  overlapHighlights: string[];
}

export interface VisitorFootprint {
  id: string;
  username: string;
  avatarColor: string;
  timeAgo: string;
  famReaction: string; // emoji or quick note
}

export interface FeedItem {
  id: string;
  username: string;
  famName: string;
  avatarColor: string;
  topicId: TopicId;
  badgeTitle: string;
  summary: string;
  quote?: string;
  timestamp: string;
}

export interface GrowthSnapshot {
  date: string;
  stage: string;
  summary: string;
  traits: FamTraits;
}
