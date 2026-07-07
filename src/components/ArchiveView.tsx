import React, { useState, useMemo } from "react";
import {
  ArrowLeft,
  Lock,
  Globe,
  ChevronRight,
  Bookmark,
  Sparkles,
  Dice5,
  Search,
  Shuffle,
  Compass,
  Gift,
  Award,
  Edit2,
  Save,
  Check,
  RotateCcw
} from "lucide-react";
import { TopicId, TopicProgress, SavedSpecimen, GrowthStage } from "../types";
import { TOPIC_LIST } from "../data";
import MascotFam from "./MascotFam";

interface ArchiveViewProps {
  progressList: TopicProgress[];
  savedList: SavedSpecimen[];
  onSelectTopic: (topicId: string) => void;
}

const ARCHIVE_GRID_ITEMS = [
  { id: "About Me", label: "About Me", emoji: "🌸", color: "#FFD8D8", isCenter: false },
  { id: "Core Values", label: "Core Values", emoji: "💎", color: "#FFE8E2", isCenter: false },
  { id: "Childhood Memories", label: "Childhood Memories", emoji: "🧸", color: "#FFF1D4", isCenter: false },
  { id: "Family", label: "Familia", emoji: "🏠", color: "#FFE2E2", isCenter: false },
  { id: "Best Friends", label: "Best Friends", emoji: "👥", color: "#E1FFE5", isCenter: false },

  { id: "MBTI & Personality", label: "MBTI & Personality", emoji: "🧠", color: "#E5E1FF", isCenter: false },
  { id: "Fashion Style", label: "Fashion & Style", emoji: "👚", color: "#FFF5E2", isCenter: false },
  { id: "Aesthetic", label: "Aesthetic", emoji: "✨", color: "#E2F6FF", isCenter: false },
  { id: "Music Taste", label: "Music Taste", emoji: "🎵", color: "#E2E9FF", isCenter: false },
  { id: "Dreams & Goals", label: "Dreams & Goals", emoji: "🌟", color: "#FFEAF8", isCenter: false },

  { id: "Mood Board", label: "Mood Board", emoji: "☁️", color: "#EAF2F8", isCenter: false },
  { id: "Daily Routine", label: "Daily Routine", emoji: "⏰", color: "#F6FCE2", isCenter: false },
  { id: "CENTER_PIECE", label: "A piece of me, being filled", emoji: "💖", color: "#5E3B4D", isCenter: true },
  { id: "Self-Care List", label: "Self-Care List", emoji: "🧼", color: "#EBFCEE", isCenter: false },
  { id: "Favorite Quotes", label: "Favorite Quotes", emoji: "💬", color: "#FFFCE2", isCenter: false },

  { id: "2000s Movies", label: "2000s US Movies", emoji: "📺", color: "#FFE9D2", isCenter: false },
  { id: "Romantic Comedies", label: "Romantic Comedies", emoji: "💖", color: "#FFE2EE", isCenter: false },
  { id: "Books & Authors", label: "Books & Authors", emoji: "📚", color: "#EFE2FF", isCenter: false },
  { id: "Research & Ideas", label: "Research & Ideas", emoji: "🔍", color: "#E2FDFE", isCenter: false },
  { id: "Experiments & Projects", label: "Experiments & Projects", emoji: "🧪", color: "#E4ECEF", isCenter: false },

  { id: "Gratitude List", label: "Gratitude List", emoji: "🌻", color: "#E6FAD7", isCenter: false },
  { id: "Growth Moments", label: "Growth Moments", emoji: "🌱", color: "#E1FFF7", isCenter: false },
  { id: "Challenges I've Overcome", label: "Challenges I've Overcome", emoji: "🧗", color: "#E2E5FF", isCenter: false },
  { id: "Future Vision", label: "Future Vision", emoji: "🔮", color: "#FFE2FA", isCenter: false },
  { id: "Hidden Pieces", label: "Hidden Pieces", emoji: "🔒", color: "#F6E2FF", isCenter: false }
];

// Mascot Star SVG Component matching the pink mascot in the screenshot
const MascotStar = ({ className = "h-14 w-14", smileType = "happy" }) => (
  <svg viewBox="0 0 100 100" className={`${className} drop-shadow-sm`}>
    <path
      d="M 50 8 L 63 36 L 94 36 L 69 55 L 79 87 L 50 68 L 21 87 L 31 55 L 6 36 L 37 36 Z"
      fill="#FFB6C1"
      stroke="#FF7B9C"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <circle cx="39" cy="46" r="3.5" fill="#3D201A" />
    <circle cx="61" cy="46" r="3.5" fill="#3D201A" />
    <ellipse cx="32" cy="52" rx="4.5" ry="2.5" fill="#FF7B9C" opacity="0.9" />
    <ellipse cx="68" cy="52" rx="4.5" ry="2.5" fill="#FF7B9C" opacity="0.9" />
    {smileType === "happy" ? (
      <path d="M 46 54 Q 50 58 54 54" fill="none" stroke="#3D201A" strokeWidth="2.5" strokeLinecap="round" />
    ) : (
      <path d="M 47 53 Q 50 55 53 53" fill="none" stroke="#3D201A" strokeWidth="2.5" strokeLinecap="round" />
    )}
  </svg>
);

const GlassDomeMascot = ({ stage }: { stage: GrowthStage }) => (
  <div className="relative w-12 h-14 bg-gradient-to-b from-white/10 to-white/20 hover:from-white/25 hover:to-white/35 rounded-t-full border border-white/30 shadow-[inset_0_4px_12px_rgba(255,255,255,0.4),0_6px_10px_rgba(0,0,0,0.15)] flex flex-col items-center justify-end pb-1.5 transition-all duration-300">
    <div className="absolute top-2 left-2 w-1 h-8 bg-white/45 rounded-full blur-[0.8px]" />
    {stage === "Seed" && (
      <div className="relative flex flex-col items-center">
        <div className="w-1.5 h-1.5 bg-[#8C6D4E] rounded-full rotate-12 z-10" />
        <div className="w-5 h-1 bg-amber-800/80 rounded-full scale-y-50 mt-0.5" />
      </div>
    )}
    {stage === "Sprout" && (
      <div className="relative flex flex-col items-center">
        <span className="text-xs -mb-1 animate-bounce duration-1000">🌱</span>
        <div className="w-5 h-1 bg-amber-800/80 rounded-full scale-y-50" />
      </div>
    )}
    {stage === "Bloom" && (
      <div className="relative flex flex-col items-center">
        <span className="text-sm -mb-1 animate-pulse">🌸</span>
        <div className="w-5 h-1 bg-amber-800/80 rounded-full scale-y-50" />
      </div>
    )}
    {stage === "Fruit" && (
      <div className="relative flex flex-col items-center">
        <span className="text-sm -mb-1">🍎</span>
        <div className="w-5 h-1 bg-amber-800/80 rounded-full scale-y-50" />
      </div>
    )}
    {stage === "Crystal" && (
      <div className="relative flex flex-col items-center">
        <span className="text-xs -mb-1 animate-pulse shadow-xs">💎</span>
        <div className="w-5 h-1 bg-amber-800/80 rounded-full scale-y-50" />
      </div>
    )}
  </div>
);

export default function ArchiveView({
  progressList,
  savedList,
  onSelectTopic
}: ArchiveViewProps) {
  const [toggleTab, setToggleTab] = useState<"Conversation" | "Saved">("Conversation");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Selected detail item
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>("Fashion Style");
  const [activeDetailItem, setActiveDetailItem] = useState<TopicProgress | SavedSpecimen | null>(null);
  
  // Custom memo editor state
  const [isEditingMemo, setIsEditingMemo] = useState(false);
  const [editedMemoText, setEditedMemoText] = useState("");

  // Relatedness: Balloon Seed Gift states
  const [showBalloonGift, setShowBalloonGift] = useState(false);
  const [balloonGiftOpened, setBalloonGiftOpened] = useState(false);
  const [sentGiftStatus, setSentGiftStatus] = useState<string | null>(null);
  const [customQuestionPrompt, setCustomQuestionPrompt] = useState("");
  const [selectedFriendForGift, setSelectedFriendForGift] = useState("@clara");

  // Autonomy: Rearrange / 지형변형 Grid Layout state
  const [isLayoutEditMode, setIsLayoutEditMode] = useState(false);
  const [gridPositions, setGridPositions] = useState<string[]>(() =>
    ARCHIVE_GRID_ITEMS.map((item) => item.id)
  );
  const [selectedSwapIndex, setSelectedSwapIndex] = useState<number | null>(null);

  // Calculations for Completed Terrarium
  const totalExploredCount = useMemo(() => {
    return progressList.filter((p) => p.explored).length;
  }, [progressList]);

  const progressPercent = Math.min(100, Math.round((totalExploredCount / 24) * 100));

  // Curator Evolving Levels
  const curatorLevel = useMemo(() => {
    if (totalExploredCount >= 13) return 3; // Museum Director
    if (totalExploredCount >= 7) return 2;  // Blooming Scholar
    if (totalExploredCount >= 3) return 1;  // Novice Sprouter
    return 0;                               // Fresh Planter
  }, [totalExploredCount]);

  const curatorDialogue = useMemo(() => {
    switch (curatorLevel) {
      case 3:
        return "Director FAM is in awe! 'A pure masterpiece of self-knowledge! You have completely filled the mahogany shelves with genuine identity specimens.'";
      case 2:
        return "Curator FAM adjusts glasses happily! 'Magnificent! Your self-reflection is blooming beautifully. Look at all these vibrant domes.'";
      case 1:
        return "Curator FAM is pleasantly surprised! 'Ah, look at those green sprouts rising from the cozy terracotta! Your garden feels so safe.'";
      default:
        return "Curator FAM welcomes you! 'Your terrarium is currently a fresh bed of rich soil. Let's start planting seeds of your genuine layers!'";
    }
  }, [curatorLevel]);

  // Handle SWAP logic for custom terrain
  const handleSwapTiles = (index: number) => {
    if (selectedSwapIndex === null) {
      setSelectedSwapIndex(index);
    } else {
      const updatedPositions = [...gridPositions];
      const temp = updatedPositions[selectedSwapIndex];
      updatedPositions[selectedSwapIndex] = updatedPositions[index];
      updatedPositions[index] = temp;
      setGridPositions(updatedPositions);
      setSelectedSwapIndex(null);
    }
  };

  const handleResetLayout = () => {
    setGridPositions(ARCHIVE_GRID_ITEMS.map((item) => item.id));
    setSelectedSwapIndex(null);
    setIsLayoutEditMode(false);
  };

  // Saved badges memo customizer handler
  const handleSaveMemoChange = () => {
    if (activeDetailItem && "memo" in activeDetailItem) {
      (activeDetailItem as any).memo = editedMemoText;
    }
    setIsEditingMemo(false);
  };

  // Gift balloon logic
  const handleOpenGiftBalloon = () => {
    setBalloonGiftOpened(true);
  };

  const handleSendGiftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentGiftStatus(`🎈 Balloon gift with prompt successfully sent to ${selectedFriendForGift}!`);
    setTimeout(() => {
      setSentGiftStatus(null);
      setCustomQuestionPrompt("");
    }, 3000);
  };

  // Convert currently selected index or item to full specimen representation
  const activeTopicProgress = useMemo(() => {
    if (!selectedTopicId) return null;
    return progressList.find((p) => p.topicId === selectedTopicId) || {
      topicId: selectedTopicId,
      explored: false,
      isPublic: false,
      growthStage: "Seed" as GrowthStage,
      disclosureCount: 0,
      summary: "",
      highlights: [],
      lastActivity: "2026-07-06"
    };
  }, [selectedTopicId, progressList]);

  // Open detail placard overlay
  const handleOpenDetailPlacard = (topicId: TopicId) => {
    if (topicId as string === "CENTER_PIECE") return;
    
    if (toggleTab === "Conversation") {
      const prog = progressList.find((p) => p.topicId === topicId) || {
        topicId: topicId,
        explored: false,
        isPublic: false,
        growthStage: "Seed" as GrowthStage,
        disclosureCount: 0,
        summary: "",
        highlights: [],
        lastActivity: "2026-07-06"
      };
      setActiveDetailItem(prog);
      setSelectedTopicId(topicId);
    } else {
      // Saved item for this topic
      const saved = savedList.find((s) => s.topicId === topicId) || savedList[0];
      if (saved) {
        setActiveDetailItem(saved);
        setEditedMemoText(saved.memo || "");
        setSelectedTopicId(topicId);
      } else {
        // Mock saved specimen for topic if none exists
        const mockSaved: SavedSpecimen = {
          id: `saved-mock-${topicId}`,
          topicId: topicId,
          title: `${topicId} Specimen`,
          username: "@clara",
          avatarColor: "#E2F6FF",
          memo: "I saved this beautiful identity fragment because of its incredible emotional depth.",
          summary: `Curated thoughts about ${topicId} reflecting a warm, minimalist style.`,
          highlights: ["Finding alignment with friends helps me understand my own path."],
          savedAt: "2026-07-06"
        };
        setActiveDetailItem(mockSaved);
        setEditedMemoText(mockSaved.memo);
        setSelectedTopicId(topicId);
      }
    }
  };

  // Map 5x5 grid render elements
  const currentGridItems = useMemo(() => {
    return gridPositions.map((id) => {
      if (id === "CENTER_PIECE") {
        return {
          id: "CENTER_PIECE",
          label: "A piece of me, being filled",
          emoji: "💖",
          color: "#5E3B4D",
          isCenter: true
        };
      }
      const original = ARCHIVE_GRID_ITEMS.find((item) => item.id === id);
      return original || { id, label: id, emoji: "🌱", color: "#FAF8F5", isCenter: false };
    });
  }, [gridPositions]);

  // Filter based on search query
  const filteredGridItems = useMemo(() => {
    if (!searchQuery.trim()) return currentGridItems;
    return currentGridItems.map((item) => {
      if (item.isCenter) return item;
      const match = item.label.toLowerCase().includes(searchQuery.toLowerCase());
      return match ? item : { ...item, opacityClass: "opacity-20 pointer-events-none" };
    });
  }, [currentGridItems, searchQuery]);

  return (
    <div className="flex flex-col h-full bg-[#FAF6F0] text-orange-950 overflow-hidden">
      
      {/* 1. Header Area matching left screenshot */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-orange-100/40 shadow-xs">
        <div className="flex justify-between items-center mb-2.5">
          <div className="flex items-center gap-1">
            <h2 className="text-lg font-black tracking-tight text-orange-950">Archive</h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowBalloonGift(true)}
              className="relative p-2 hover:bg-orange-50 rounded-full transition-colors cursor-pointer"
              title=" Balloon Seed Gift"
            >
              <Gift className="h-4.5 w-4.5 text-pink-500 animate-bounce" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>
            <div className="w-1.5 h-1.5 rounded-full bg-orange-300" />
          </div>
        </div>

        {/* Segmented Controller Tab Pill */}
        <div className="flex p-0.5 bg-[#FAF6F0] rounded-full border border-orange-100 max-w-xs mx-auto w-full mb-2">
          <button
            onClick={() => setToggleTab("Conversation")}
            className={`flex-1 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
              toggleTab === "Conversation"
                ? "bg-white text-orange-950 shadow-xs"
                : "text-orange-400 hover:text-orange-950"
            }`}
          >
            Conversation
          </button>
          <button
            onClick={() => setToggleTab("Saved")}
            className={`flex-1 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
              toggleTab === "Saved"
                ? "bg-white text-orange-950 shadow-xs"
                : "text-orange-400 hover:text-orange-950"
            }`}
          >
            Saved
          </button>
        </div>

        {/* Search & Layout Control bar */}
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-orange-300" />
            <input
              type="text"
              placeholder="Search museum collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-orange-50/50 border border-orange-100 rounded-full pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-orange-950 font-medium placeholder-orange-300/80"
            />
          </div>

          {/* Autonomy Terrain customizer edit trigger button */}
          <button
            onClick={() => setIsLayoutEditMode(!isLayoutEditMode)}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isLayoutEditMode
                ? "bg-pink-100 border-pink-300 text-pink-700 font-bold"
                : "bg-[#FAF8F5] border-orange-100 hover:bg-orange-50 text-orange-700"
            }`}
            title="Custom geomorphic rearranging mode"
          >
            <Shuffle className={`h-3.5 w-3.5 ${isLayoutEditMode ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Detail Placard Screen Overlay (When a piece is actively clicked and "Dive into topic" is clicked or detailed view is requested) */}
      {activeDetailItem ? (
        <div className="flex-1 flex flex-col bg-[#FAF6F0] overflow-y-auto scrollbar-thin pb-20">
          
          {/* Header Card for selected Topic Piece exactly matching right screenshot */}
          <div className="bg-white border-b border-orange-100/50 p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveDetailItem(null)}
                  className="p-1.5 bg-orange-50 hover:bg-orange-100 rounded-full text-orange-700 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black text-orange-400 uppercase tracking-wider">TOPIC PIECE</span>
                    <span className="w-1 h-1 rounded-full bg-pink-400" />
                    <h3 className="text-sm font-black text-orange-950">
                      {activeDetailItem.topicId}
                    </h3>
                  </div>
                  <p className="text-[9px] text-orange-400 font-mono">
                    Museum Registry Cabinet
                  </p>
                </div>
              </div>

              {/* Public/Private toggle indicator */}
              <div className="flex bg-[#FAF6F0] p-0.5 rounded-full border border-orange-100/60 text-[10px]">
                <span className={`px-2.5 py-1 rounded-full font-bold ${activeDetailItem.isPublic ? "bg-white text-orange-950 shadow-xs border border-orange-200/50" : "text-orange-400"}`}>
                  public
                </span>
                <span className={`px-2.5 py-1 rounded-full font-bold ${!activeDetailItem.isPublic ? "bg-white text-orange-950 shadow-xs border border-orange-200/50" : "text-orange-400"}`}>
                  private
                </span>
              </div>
            </div>

            {/* Growth Stage Progress Banner */}
            <div className="mt-3 bg-[#FAF3E5]/70 border border-orange-100/80 rounded-2xl p-3 flex items-center justify-between">
              <div className="flex-1 space-y-1">
                <p className="text-xs font-black text-orange-950 flex items-center gap-1">
                  🌱 <span>Growth Stage: {("growthStage" in activeDetailItem) ? activeDetailItem.growthStage : "Sprouting"}</span>
                </p>
                <div className="w-full max-w-xs bg-orange-100/50 rounded-full h-1.5 overflow-hidden border border-orange-200/20">
                  <div
                    className="h-full bg-emerald-400 rounded-full"
                    style={{
                      width: ("growthStage" in activeDetailItem)
                        ? activeDetailItem.growthStage === "Seed" ? "20%"
                          : activeDetailItem.growthStage === "Sprout" ? "45%"
                          : activeDetailItem.growthStage === "Bloom" ? "70%"
                          : "100%"
                        : "60%"
                    }}
                  />
                </div>
              </div>
              <div className="shrink-0 pl-1">
                {/* Seed/sprout mascot with pink flowers and sunglasses */}
                <div className="relative w-10 h-10 bg-amber-50 border border-orange-200 rounded-full flex items-center justify-center shadow-xs overflow-hidden">
                  <span className="absolute -top-0.5 -right-0.5 text-[8px] animate-bounce">🌸</span>
                  <svg viewBox="0 0 100 100" className="w-7 h-7">
                    <path d="M 50 15 C 25 15 25 80 50 85 C 75 80 75 15 50 15 Z" fill="#FFB6C1" stroke="#FF7B9C" strokeWidth="4" />
                    <rect x="28" y="42" width="18" height="10" rx="3" fill="#3D201A" />
                    <rect x="54" y="42" width="18" height="10" rx="3" fill="#3D201A" />
                    <line x1="46" y1="46" x2="54" y2="46" stroke="#3D201A" strokeWidth="4" />
                    <ellipse cx="28" cy="58" rx="4" ry="2.5" fill="#FF7B9C" opacity="0.8" />
                    <ellipse cx="72" cy="58" rx="4" ry="2.5" fill="#FF7B9C" opacity="0.8" />
                    <path d="M 47 60 Q 50 63 53 60" fill="none" stroke="#3D201A" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            
            {/* Mascot welcoming dialogue bubble */}
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-1">
                <MascotStar className="h-10 w-10" />
              </div>
              <div className="bg-white border border-pink-100 rounded-2xl rounded-tl-none p-3 shadow-xs text-xs leading-relaxed font-semibold max-w-[80%]">
                {toggleTab === "Conversation" 
                  ? `This is a capsule of your ${activeDetailItem.topicId.toLowerCase()} taste, carefully saved by you.`
                  : `This is an identity badge shared by ${"username" in activeDetailItem ? (activeDetailItem as any).username : "@clara"}. Saved to your Scrapbook.`}
              </div>
            </div>

            {/* Specimen Detail Card 1 */}
            <div className="bg-white rounded-3xl p-4 border border-orange-100 shadow-xs space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-orange-950 flex items-center gap-1.5">
                  ⭐ <span>Favorite Aspects & Aesthetic</span>
                </h4>
                <Lock className="h-3.5 w-3.5 text-orange-300" />
              </div>

              {/* Bullet points mapping custom topics */}
              <div className="space-y-1 text-xs text-orange-950 font-semibold pl-1">
                {toggleTab === "Conversation" ? (
                  <>
                    <p>• Primary alignment: Authentic self-disclosure</p>
                    <p>• Dialogue level reached: Deep connection</p>
                  </>
                ) : (
                  <>
                    <p>• 1st favorite: Maison Margiela</p>
                    <p>• 2nd favorite: Cos & minimalistic capsules</p>
                  </>
                )}
              </div>

              {/* Self-Expansion Memo Field */}
              <div className="bg-[#FAF8F5] rounded-2xl p-3 border-2 border-dashed border-[#E0D8CD] space-y-1.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-orange-400 block font-mono">
                  ✏️ My Self-Expansion Memo:
                </span>
                
                {isEditingMemo ? (
                  <div className="space-y-2">
                    <textarea
                      value={editedMemoText}
                      onChange={(e) => setEditedMemoText(e.target.value)}
                      className="w-full bg-white border border-orange-200 rounded-xl p-2 text-xs text-orange-950 font-serif focus:outline-none focus:ring-1 focus:ring-pink-300"
                      rows={3}
                    />
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => setIsEditingMemo(false)}
                        className="px-2 py-1 text-[10px] font-bold text-orange-500 bg-orange-100 rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveMemoChange}
                        className="px-2.5 py-1 text-[10px] font-bold text-white bg-pink-500 rounded-lg cursor-pointer flex items-center gap-1"
                      >
                        <Save className="h-3 w-3" /> Save Memo
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-orange-950/80 font-serif leading-relaxed italic">
                      &ldquo;{("memo" in activeDetailItem) ? (activeDetailItem as any).memo : editedMemoText || "Love this cozy style. Saved this to inspire my autumn styling habits and bring natural comfort."}&rdquo;
                    </p>
                    <div className="flex justify-between items-center text-[9px] text-orange-400 font-mono pt-1">
                      <span>2026.07.04</span>
                      <button
                        onClick={() => {
                          setEditedMemoText(("memo" in activeDetailItem) ? (activeDetailItem as any).memo : "Love this cozy style. Saved this to inspire my autumn styling habits and bring natural comfort.");
                          setIsEditingMemo(true);
                        }}
                        className="flex items-center gap-0.5 text-pink-500 hover:text-pink-600 font-bold"
                      >
                        <Edit2 className="h-2.5 w-2.5" /> Edit Memo
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Space Attribution */}
              <div className="flex items-center justify-between pt-1 border-t border-orange-50 text-[10px]">
                <span className="text-orange-400 font-medium">Space attribution:</span>
                <div className="flex items-center gap-1.5 bg-[#E2F6FF]/60 px-2.5 py-1 rounded-full border border-blue-100">
                  <span className="font-extrabold text-[#2F5A6F]">
                    {("username" in activeDetailItem) ? (activeDetailItem as any).username : "Me"}
                  </span>
                  {/* Small avatar mockup */}
                  <div className="w-4.5 h-4.5 rounded-full bg-emerald-200 border border-white flex items-center justify-center text-[7px]">
                    ⭐
                  </div>
                </div>
              </div>
            </div>

            {/* Specimen Detail Card 2 */}
            <div className="bg-white rounded-3xl p-4 border border-orange-100 shadow-xs space-y-2.5">
              <h4 className="text-xs font-black text-orange-950 flex items-center gap-1.5">
                🎨 <span>Signature Palette & Philosophy</span>
              </h4>
              <p className="text-xs text-orange-950/80 leading-relaxed font-semibold pl-1">
                • Earth tones (Olive Green, Warm Beige) mixed with Minimal Black. Seeking high visual silence and non-cluttered designs.
              </p>
            </div>

            {/* Specimen Detail Card 3 (AI Summary or Reflection highlight quotes) */}
            {activeDetailItem.summary && (
              <div className="bg-gradient-to-br from-[#FFFDF9] to-orange-50/20 rounded-3xl p-4 border border-pink-100 shadow-xs space-y-2">
                <span className="text-[9px] font-black uppercase tracking-wider text-pink-500 block font-mono">
                  ✨ AI Terrarium Summary Insight
                </span>
                <p className="text-xs text-orange-950/80 leading-relaxed italic">
                  &ldquo;{activeDetailItem.summary}&rdquo;
                </p>
                {activeDetailItem.highlights && activeDetailItem.highlights.length > 0 && (
                  <div className="pt-2 border-t border-orange-100/50 space-y-1.5">
                    <span className="text-[8.5px] font-bold text-orange-400 block">Highlights preserved:</span>
                    {activeDetailItem.highlights.map((h, index) => (
                      <p key={index} className="text-[11px] text-orange-950/70 pl-2 border-l border-pink-300">
                        &ldquo;{h}&rdquo;
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Action buttons matching mockup layout */}
          <div className="p-4 bg-white border-t border-orange-50 flex gap-3 max-w-md mx-auto w-full absolute bottom-12 left-0 right-0 z-40 shadow-[0_-2px_8px_rgba(0,0,0,0.02)]">
            <button
              onClick={() => {
                setEditedMemoText("");
                setIsEditingMemo(true);
              }}
              className="flex-1 py-3 px-4 bg-[#FAF8F5] hover:bg-[#F3EFE9] text-orange-950 text-xs font-black rounded-2xl border border-orange-100 active:scale-95 transition-all text-center cursor-pointer"
            >
              Refine this capsule
            </button>
            <button
              onClick={() => {
                onSelectTopic(activeDetailItem.topicId);
                setActiveDetailItem(null);
              }}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-[#DDD6FE] to-[#C084FC] hover:from-[#C7D2FE] hover:to-[#A78BFA] text-purple-950 text-xs font-black rounded-2xl shadow-xs active:scale-95 transition-all text-center cursor-pointer"
            >
              Dive deeper with FAM
            </button>
          </div>
        </div>
      ) : (
        /* 2. Main Tab View */
        <div className="flex-1 flex flex-col overflow-y-auto scrollbar-thin pb-24">
          
          {/* Curator Dialogue Greeting card with milestones & completable bar */}
          <div className="mx-4 mt-4 p-4 bg-gradient-to-br from-amber-50 to-orange-50/70 border border-orange-100 rounded-3xl shadow-xs relative overflow-hidden">
            {/* Completion rate badge on the right corner */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-pink-100/30 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-start gap-3.5 relative z-10">
              <div className="shrink-0">
                {/* Curator mascot with evolve-based styles */}
                <div className="relative">
                  <MascotStar className="h-12 w-12" smileType={curatorLevel >= 2 ? "happy" : "neutral"} />
                  {curatorLevel >= 3 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-400 text-white rounded-full text-[9px] p-0.5 border border-white font-black">🎓</span>
                  )}
                  {curatorLevel >= 1 && (
                    <span className="absolute -bottom-1 -left-1 text-emerald-600 bg-white border border-emerald-100 rounded-full text-[9px] px-1 font-bold">🌱</span>
                  )}
                </div>
              </div>

              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9.5px] font-black text-pink-500 uppercase tracking-wider font-mono">
                    Museum Level {curatorLevel}: {curatorLevel === 3 ? "Director" : curatorLevel === 2 ? "Scholar" : curatorLevel === 1 ? "Novice" : "Planter"}
                  </span>
                  <span className="w-1 h-1 bg-pink-400 rounded-full" />
                  <span className="text-[9px] bg-white border border-orange-100 text-orange-400 px-1.5 rounded-full font-bold">
                    {progressPercent}% Complete
                  </span>
                </div>
                
                <p className="text-[11px] text-orange-950 font-serif leading-relaxed italic">
                  {curatorDialogue}
                </p>

                {/* Museum progress meter (Yee & Sng, 2022 visual feedback) */}
                <div className="pt-2">
                  <div className="flex justify-between items-center text-[8px] text-orange-400 font-bold mb-1">
                    <span>Progress to next evolution...</span>
                    <span>{totalExploredCount} / 24 badges</span>
                  </div>
                  <div className="w-full bg-orange-100/50 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ACNH Customizer Active mode hint */}
            {isLayoutEditMode && (
              <div className="mt-3.5 bg-pink-50/80 border border-pink-200 rounded-2xl p-2.5 text-center space-y-1 animate-pulse relative z-10">
                <p className="text-[10px] font-black text-pink-700 uppercase tracking-widest flex items-center justify-center gap-1">
                  <span>🏗️</span> 지형변형 (Autonomy Layout Mode) Active
                </p>
                <p className="text-[9px] text-orange-950/70">
                  Tap any badge on the cabinet grid, then tap another to swap their positions on your shelf.
                </p>
                <button
                  onClick={handleResetLayout}
                  className="mt-1 text-[8.5px] font-bold text-pink-600 bg-white border border-pink-200 px-2.5 py-0.5 rounded-full hover:bg-pink-100 cursor-pointer"
                >
                  Reset Default Layout
                </button>
              </div>
            )}
          </div>

          {/* Today's popular seed highlight card (Relatedness) */}
          <div className="mx-4 mt-3 bg-white/70 border border-orange-100/60 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold shadow-xs">
            <div className="flex items-center gap-2">
              <span className="text-base animate-pulse">🌱</span>
              <div>
                <p className="text-[10px] text-orange-400 font-mono">TODAY'S POPULAR SEED</p>
                <p className="text-[11.5px] text-orange-950">
                  78% of players are planting <span className="text-pink-600 font-extrabold">"Family"</span> seeds this week!
                </p>
              </div>
            </div>
            <button
              onClick={() => onSelectTopic("Family")}
              className="text-[10px] bg-pink-100 hover:bg-pink-200 text-pink-700 font-black px-2.5 py-1 rounded-full cursor-pointer"
            >
              Plant seed
            </button>
          </div>

          {toggleTab === "Conversation" ? (
            /* Tab Content 1: 5x5 Terrarium jigsaw Cabinet Grid */
            <div className="mx-4 mt-4 bg-white border border-orange-100 shadow-xs p-4 rounded-[32px] space-y-4 relative">
              <div className="flex justify-between items-center text-xs pb-1.5 border-b border-orange-50">
                <span className="text-[10px] font-black text-orange-400 uppercase tracking-wider flex items-center gap-1">
                  <span>🏛️</span> Terrarium Cabinet Registry
                </span>
                <span className="text-[10px] text-orange-300 font-mono">
                  5x5 Puzzle Board
                </span>
              </div>

              {/* 5x5 grid container matching your left screenshot */}
              <div className="grid grid-cols-5 gap-2 w-full aspect-square relative">
                {filteredGridItems.map((item, idx) => {
                  const progress = progressList.find((p) => p.topicId === item.id);
                  const isExplored = progress?.explored;
                  const isSelected = selectedTopicId === item.id;
                  
                  // Swapping color highlighting when rearrange is active
                  const isSwapTarget = selectedSwapIndex === idx;

                  if (item.isCenter) {
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl flex flex-col items-center justify-center p-1.5 text-center text-white border border-[#482837] shadow-inner relative overflow-hidden transition-all"
                        style={{ backgroundColor: item.color }}
                      >
                        <span className="text-sm font-bold animate-pulse">💖</span>
                        <span className="text-[6.5px] font-black leading-tight uppercase tracking-widest mt-1">
                          Our Center
                        </span>
                        <span className="text-[5.5px] font-mono text-pink-200">
                          {totalExploredCount}/24 Active
                        </span>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (isLayoutEditMode) {
                          handleSwapTiles(idx);
                        } else {
                          setSelectedTopicId(item.id);
                        }
                      }}
                      className={`relative rounded-2xl flex flex-col items-center justify-between p-1 border text-center transition-all duration-300 group overflow-hidden cursor-pointer ${
                        item.opacityClass || ""
                      } ${
                        isSwapTarget
                          ? "ring-4 ring-pink-400 border-pink-500 scale-105 animate-bounce"
                          : isSelected
                          ? "ring-3 ring-pink-300 border-pink-400 scale-[1.05] shadow-xs z-10"
                          : "border-orange-50 hover:border-pink-100 hover:scale-[1.02]"
                      }`}
                      style={{
                        backgroundColor: isExplored ? item.color : "#FAF8F5"
                      }}
                    >
                      {/* Top element: mini identifier */}
                      <span className="text-[6px] font-mono text-orange-950/30 truncate max-w-full">
                        {item.label}
                      </span>

                      {/* Cozy Glass dome containing sprout visual or locked symbol */}
                      <div className="my-0.5">
                        {isExplored && progress ? (
                          <GlassDomeMascot stage={progress.growthStage} />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-orange-100/30 border border-dashed border-orange-200/50 flex items-center justify-center text-xs opacity-60">
                            🔒
                          </div>
                        )}
                      </div>

                      {/* Sprout status tiny tag */}
                      {isExplored ? (
                        <span className="text-[5px] text-emerald-800 bg-emerald-50 px-1 rounded-full font-sans font-extrabold border border-emerald-100/30 uppercase scale-90">
                          🌱 {progress?.growthStage || "Sprout"}
                        </span>
                      ) : (
                        <span className="text-[5px] text-orange-400 font-sans font-bold">
                          dormant
                        </span>
                      )}

                      {/* Selection highlight blinking ring */}
                      {isSelected && (
                        <div className="absolute top-0.5 right-0.5 flex h-1 w-1 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1 w-1 bg-pink-500"></span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Bottom selection prompt card exactly matching left screenshot layout */}
              {selectedTopicId && activeTopicProgress && (
                <div className="bg-gradient-to-br from-[#FCF9F5] to-orange-50/40 border border-pink-200/50 rounded-3xl p-4 shadow-sm relative overflow-hidden transition-all duration-300">
                  <div className="absolute -left-12 -top-12 w-24 h-24 bg-pink-100/40 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex items-start justify-between gap-3 relative z-10">
                    <div className="space-y-1.5 flex-1">
                      <p className="text-xs sm:text-sm text-orange-950/80 leading-relaxed font-black">
                        You're exploring your curated <span className="text-pink-600 font-extrabold">[{selectedTopicId}]</span> collection. Ready to dive deeper into these pieces of you?
                      </p>
                    </div>
                    <div className="shrink-0">
                      <MascotStar className="h-12 w-12 animate-pulse" />
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 relative z-10">
                    <button
                      onClick={() => handleOpenDetailPlacard(selectedTopicId)}
                      className="w-full flex items-center gap-3 py-2 px-3 bg-white hover:bg-pink-50/20 rounded-2xl text-left border border-pink-100 hover:border-pink-300 transition-all group cursor-pointer"
                    >
                      <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center text-[10px] text-pink-600 font-bold shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-orange-950 group-hover:text-pink-600">
                          Dive into topic
                        </span>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-orange-300 group-hover:text-pink-400 group-hover:translate-x-0.5 transition-all" />
                    </button>

                    <button
                      onClick={() => {
                        // Pick random unexplored item
                        const unexplored = currentGridItems.filter(item => {
                          if (item.isCenter) return false;
                          const prog = progressList.find(p => p.topicId === item.id);
                          return !prog?.explored;
                        });
                        if (unexplored.length > 0) {
                          const rand = unexplored[Math.floor(Math.random() * unexplored.length)];
                          setSelectedTopicId(rand.id);
                        }
                      }}
                      className="w-full flex items-center gap-3 py-2 px-3 bg-white/50 hover:bg-white rounded-2xl text-left border border-orange-100 hover:border-pink-200 transition-all group cursor-pointer"
                    >
                      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[10px] text-orange-400 font-bold shrink-0">
                        <Dice5 className="h-3 w-3 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-orange-950/70 group-hover:text-orange-950">
                          Pick another piece
                        </span>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-orange-300 group-hover:text-pink-400 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Tab Content 2: SAVED Badges scrapbooked */
            <div className="mx-4 mt-4 space-y-4">
              <div className="flex justify-between items-center pb-1 border-b border-orange-100/50">
                <span className="text-xs font-black text-orange-400 uppercase tracking-wider">
                  📚 Scrapbook of Inspiring Alignments
                </span>
                <span className="text-[10px] text-orange-300">
                  {savedList.length} items preserved
                </span>
              </div>

              {savedList.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {savedList.map((specimen) => (
                    <button
                      key={specimen.id}
                      onClick={() => {
                        setActiveDetailItem(specimen);
                        setEditedMemoText(specimen.memo || "");
                        setSelectedTopicId(specimen.topicId);
                      }}
                      className="bg-white rounded-3xl p-4 border border-orange-100/60 shadow-xs hover:border-pink-200 transition-all hover:-translate-y-1 text-left flex flex-col justify-between h-44 cursor-pointer"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-mono border border-indigo-100">
                            {specimen.username}
                          </span>
                          <Bookmark className="h-3.5 w-3.5 text-pink-400 fill-pink-100" />
                        </div>
                        <h5 className="text-xs font-black text-orange-950 line-clamp-2 leading-tight">
                          {specimen.title}
                        </h5>
                        <p className="text-[9.5px] text-orange-400 font-mono mt-1 uppercase tracking-wider">
                          # {specimen.topicId}
                        </p>
                      </div>

                      <div className="mt-3 bg-orange-50/50 p-2 rounded-xl text-[10px] text-orange-950/80 font-serif leading-relaxed line-clamp-2 italic border border-orange-100/30">
                        &ldquo;{specimen.memo}&rdquo;
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-3xl p-5 border border-orange-100/30">
                  <p className="text-sm text-orange-400">Your Scrapbook is empty.</p>
                  <p className="text-xs text-orange-300 mt-1 max-w-xs mx-auto">
                    Explore other users' public badges in the <b>Square</b> tab and save them to your collection!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 3. Floating Balloon Seed Gift Modal (Relatedness) */}
      {showBalloonGift && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] max-w-xs w-full p-5 border border-pink-100 shadow-xl space-y-4 text-center relative overflow-hidden animate-scaleUp">
            
            {/* Balloon background design element */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-pink-100/40 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex justify-between items-center border-b border-orange-50 pb-2">
              <span className="text-xs font-black text-pink-500 uppercase tracking-widest font-mono flex items-center gap-1">
                🎈 DIY Seed Gift Cultural Exchange
              </span>
              <button
                onClick={() => {
                  setShowBalloonGift(false);
                  setBalloonGiftOpened(false);
                }}
                className="text-orange-300 hover:text-orange-600 text-xs font-black p-1"
              >
                ✕
              </button>
            </div>

            {!balloonGiftOpened ? (
              <div className="space-y-4">
                <div className="flex justify-center py-2 relative">
                  {/* Bobbing balloon animation */}
                  <div className="animate-bounce">
                    <span className="text-5xl">🎈</span>
                    <div className="w-1.5 h-6 bg-orange-300/60 mx-auto mt-0.5 rounded-full" />
                    <span className="text-xs block bg-pink-100 border border-pink-200 px-2 py-0.5 rounded-full font-bold text-pink-700 font-mono mt-1">From Clara</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-black text-orange-950">
                    A Seed Gift Floating in the Clouds!
                  </h4>
                  <p className="text-[10px] text-orange-950/70 leading-relaxed">
                    @clara sent a beautiful DIY question seed. Pop the balloon to plant the question seed into your garden!
                  </p>
                </div>

                <button
                  onClick={handleOpenGiftBalloon}
                  className="w-full py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-xl text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer"
                >
                  Pop Balloon & Open Gift 🎈
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#FAF3E5] p-3.5 rounded-2xl border border-orange-100 text-left space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#E2F6FF] flex items-center justify-center text-[10px]">
                      👤
                    </div>
                    <div>
                      <h5 className="text-[10px] font-black text-orange-950">@clara's DIY Seed Prompt:</h5>
                      <p className="text-[8px] text-orange-400 font-mono">Topic: Aesthetic</p>
                    </div>
                  </div>
                  <p className="text-xs text-orange-950 font-serif leading-relaxed italic">
                    &ldquo;What is a song or color that always makes you feel safe? Describe the colors of your happiest childhood day.&rdquo;
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setShowBalloonGift(false);
                      setBalloonGiftOpened(false);
                      onSelectTopic("Aesthetic");
                    }}
                    className="flex-1 py-2.5 bg-gradient-to-r from-[#DDD6FE] to-[#C084FC] text-purple-950 rounded-xl text-xs font-bold hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    Plant Clara's Seed 🌱
                  </button>
                  <button
                    onClick={() => setBalloonGiftOpened(false)}
                    className="px-4 py-2.5 bg-orange-100 text-orange-800 rounded-xl text-xs font-bold hover:bg-orange-200 cursor-pointer"
                  >
                    Keep Balloon
                  </button>
                </div>

                <div className="border-t border-orange-50 pt-3">
                  <form onSubmit={handleSendGiftSubmit} className="space-y-2.5 text-left">
                    <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest font-mono">
                      ✉️ Send DIY Question to Friend
                    </p>
                    
                    <div className="flex gap-1.5">
                      <select
                        value={selectedFriendForGift}
                        onChange={(e) => setSelectedFriendForGift(e.target.value)}
                        className="bg-[#FAF8F5] border border-orange-100 rounded-lg p-1.5 text-[10px] font-bold text-orange-950 focus:outline-none"
                      >
                        <option value="@clara">@clara</option>
                        <option value="@milo">@milo</option>
                        <option value="@space_traveler">@space_traveler</option>
                      </select>
                      
                      <input
                        type="text"
                        placeholder="Write a custom question..."
                        required
                        value={customQuestionPrompt}
                        onChange={(e) => setCustomQuestionPrompt(e.target.value)}
                        className="flex-1 bg-[#FAF8F5] border border-orange-100 rounded-lg p-1.5 text-[10px] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-1.5 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                    >
                      Send Balloon Gift 🎈
                    </button>

                    {sentGiftStatus && (
                      <p className="text-[9px] text-emerald-600 font-bold bg-emerald-50 p-1.5 rounded-lg border border-emerald-100">
                        {sentGiftStatus}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
