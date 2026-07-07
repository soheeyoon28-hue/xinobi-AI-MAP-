import React, { useState, useMemo } from "react";
import {
  Search,
  Calendar,
  MoreVertical,
  Dice5,
  CheckCircle2,
  Leaf,
  Lock,
  Star,
  ChevronRight,
  User,
  Brain,
  Sparkles,
  Heart,
  Quote,
  Flower,
  Home,
  Users,
  Sprout,
  Shirt,
  Music,
  Cloud,
  Clock,
  Film,
  HeartPulse,
  BookOpen,
  FlaskConical,
  Mountain,
  Eye,
  Sparkle,
  Smile
} from "lucide-react";
import { TopicDef, TopicProgress } from "../types";
import { TOPIC_LIST } from "../data";

interface PiecesBoardProps {
  progressList: TopicProgress[];
  onSelectTopic: (topicId: string) => void;
  selectedTopicId: string | null;
  onSetSelectedTopicId: (topicId: string) => void;
  onOpenTimeline: () => void;
}

export default function PiecesBoard({
  progressList,
  onSelectTopic,
  selectedTopicId,
  onSetSelectedTopicId,
  onOpenTimeline
}: PiecesBoardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isRolling, setIsRolling] = useState(false);
  const [diceResult, setDiceResult] = useState<number | null>(null);

  // Index map of progress for instant lookup
  const progressMap = useMemo(() => {
    const map = new Map<string, TopicProgress>();
    progressList.forEach((p) => map.set(p.topicId, p));
    return map;
  }, [progressList]);

  // Topic icon mapper
  const renderTopicIcon = (iconName: string, className = "h-4.5 w-4.5") => {
    switch (iconName) {
      case "user":
        return <User className={className} />;
      case "brain":
        return <Brain className={className} />;
      case "sparkles":
        return <Sparkles className={className} />;
      case "lock":
        return <Lock className={className} />;
      case "heart":
        return <Heart className={className} />;
      case "quote":
        return <Quote className={className} />;
      case "flower":
        return <Flower className={className} />;
      case "star":
        return <Star className={className} />;
      case "teddy":
        return <Smile className={className} />;
      case "home":
        return <Home className={className} />;
      case "users":
        return <Users className={className} />;
      case "sprout":
        return <Sprout className={className} />;
      case "shirt":
        return <Shirt className={className} />;
      case "music":
        return <Music className={className} />;
      case "cloud":
        return <Cloud className={className} />;
      case "clock":
        return <Clock className={className} />;
      case "film":
        return <Film className={className} />;
      case "heart-pulse":
        return <HeartPulse className={className} />;
      case "book-open":
        return <BookOpen className={className} />;
      case "search":
        return <Search className={className} />;
      case "flask":
        return <FlaskConical className={className} />;
      case "mountain":
        return <Mountain className={className} />;
      case "eye":
        return <Eye className={className} />;
      case "sparkle":
        return <Sparkle className={className} />;
      default:
        return <Leaf className={className} />;
    }
  };

  // Dice roll helper: picks a random uncompleted topic or just any random topic
  const handleRollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    setDiceResult(null);

    // Dynamic animation delay
    let counter = 0;
    const interval = setInterval(() => {
      const tempIndex = Math.floor(Math.random() * TOPIC_LIST.length);
      onSetSelectedTopicId(TOPIC_LIST[tempIndex].id);
      counter++;
      if (counter > 8) {
        clearInterval(interval);
        // Final pick
        const uncompleted = TOPIC_LIST.filter(t => !progressMap.get(t.id)?.explored);
        const sourceList = uncompleted.length > 0 ? uncompleted : TOPIC_LIST;
        const finalTopic = sourceList[Math.floor(Math.random() * sourceList.length)];
        
        onSetSelectedTopicId(finalTopic.id);
        setIsRolling(false);
        setDiceResult(Math.floor(Math.random() * 6) + 1);
      }
    }, 120);
  };

  // Mascot Star SVG Component matching the pink mascot in the screenshot
  const MascotStar = ({ className = "h-14 w-14" }) => (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-sm`}>
      {/* Star base */}
      <path
        d="M 50 8 L 63 36 L 94 36 L 69 55 L 79 87 L 50 68 L 21 87 L 31 55 L 6 36 L 37 36 Z"
        fill="#FFB6C1"
        stroke="#FF7B9C"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="39" cy="46" r="3.5" fill="#3D201A" />
      <circle cx="61" cy="46" r="3.5" fill="#3D201A" />
      {/* Blush cheeks */}
      <ellipse cx="32" cy="52" rx="4.5" ry="2.5" fill="#FF7B9C" opacity="0.9" />
      <ellipse cx="68" cy="52" rx="4.5" ry="2.5" fill="#FF7B9C" opacity="0.9" />
      {/* Smile */}
      <path d="M 46 54 Q 50 58 54 54" fill="none" stroke="#3D201A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );

  // Winding / Snaking Path generation for 6 columns, 4 rows (24 tiles total)
  const pathD = useMemo(() => {
    let d = "";
    for (let i = 0; i < 24; i++) {
      const r = Math.floor(i / 6);
      const c = r % 2 === 0 ? (i % 6) : (5 - (i % 6));
      // coordinates mapped inside a 600x400 viewBox
      const x = (c + 0.5) * 100;
      const y = (r + 0.5) * 100;
      if (i === 0) {
        d += `M ${x} ${y}`;
      } else {
        d += ` L ${x} ${y}`;
      }
    }
    return d;
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#FCF9F5]">
      {/* Search and Top Panel */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-orange-50/60 shadow-sm flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-orange-200" />
          <input
            type="text"
            placeholder="Search my identity pieces..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-sm bg-[#FAF8F5] border border-orange-100 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-300 focus:bg-white text-orange-950 placeholder-orange-300"
          />
        </div>
        <button
          onClick={onOpenTimeline}
          id="open-timeline-btn"
          className="p-2 text-orange-400 hover:text-pink-400 hover:bg-pink-50 rounded-full transition-colors"
          title="Past Growth Timeline"
        >
          <Calendar className="h-5 w-5" />
        </button>
        <button className="p-2 text-orange-400 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-colors">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      {/* Main Cozy Board Map Canvas Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-thin flex flex-col justify-between">
        <div className="relative bg-white rounded-3xl p-4 border border-orange-100/50 shadow-sm max-w-md mx-auto overflow-hidden w-full">
          {/* Subtle warm decorative background details */}
          <div className="absolute inset-0 bg-radial-gradient from-amber-50/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-orange-50">
            <span className="text-xs font-bold tracking-wider text-pink-400 uppercase flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-pink-300 stroke-pink-400" />
              START: The Garden
            </span>
            <span className="text-xs font-semibold text-orange-300">
              {progressList.filter(p => p.explored).length} / {TOPIC_LIST.length} Revealed
            </span>
          </div>

          {/* Snaking Stepping Stones Container */}
          <div className="relative z-10 w-full" style={{ height: "420px" }}>
            {/* SVG Trail Connection Line */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 600 400"
              preserveAspectRatio="none"
              style={{ zIndex: 0 }}
            >
              <path
                d={pathD}
                fill="none"
                stroke="#FFEAEF"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d={pathD}
                fill="none"
                stroke="#FF8DA1"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="6 8"
              />
            </svg>

            {/* Grid layout containing the 6x4 snaking tiles */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-x-2.5 gap-y-3 w-full h-full z-10">
              {TOPIC_LIST.map((topic, originalIndex) => {
                const progress = progressMap.get(topic.id);
                const isExplored = progress?.explored;
                const isSelected = selectedTopicId === topic.id;
                
                // Search match check
                const isMatch = !searchQuery.trim() || 
                  topic.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  topic.sublabel.toLowerCase().includes(searchQuery.toLowerCase());

                const r = Math.floor(originalIndex / 6);
                const c = r % 2 === 0 ? (originalIndex % 6) : (5 - (originalIndex % 6));

                // Colors based on state
                const backgroundColor = isExplored ? topic.color : "#FAF8F5";

                return (
                  <button
                    key={topic.id}
                    id={`topic-tile-${originalIndex}`}
                    disabled={!isMatch}
                    onClick={() => {
                      onSetSelectedTopicId(topic.id);
                    }}
                    className={`relative flex flex-col items-center justify-between p-1 rounded-xl border text-center transition-all duration-300 group overflow-hidden cursor-pointer ${
                      !isMatch
                        ? "opacity-15 saturate-50 pointer-events-none"
                        : isSelected
                        ? "ring-4 ring-pink-300 border-pink-400 scale-[1.08] shadow-md z-20"
                        : "border-orange-100/80 hover:border-pink-200 shadow-sm hover:-translate-y-0.5 active:scale-95 z-10"
                    }`}
                    style={{
                      backgroundColor,
                      gridColumnStart: c + 1,
                      gridRowStart: r + 1,
                    }}
                  >
                    {/* Top element: Special label for first and last, or just step number */}
                    <div className="text-[7px] font-mono font-bold text-orange-950/30">
                      {originalIndex === 0 ? "START" : originalIndex === 23 ? "GROW" : `#${originalIndex + 1}`}
                    </div>

                    {/* Icon wrapper */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs ${
                      isExplored ? "bg-white/80 text-orange-900" : "bg-orange-50 text-orange-400"
                    }`}>
                      {topic.id === "Hidden Pieces" && !isExplored ? (
                        <Lock className="h-3.5 w-3.5" />
                      ) : originalIndex === 0 || originalIndex === 23 ? (
                        <MascotStar className="h-6 w-6" />
                      ) : (
                        renderTopicIcon(topic.iconName, "h-3.5 w-3.5")
                      )}
                    </div>

                    {/* Labels */}
                    <div className="w-full flex flex-col justify-center">
                      <h4 className={`text-[8px] sm:text-[9px] leading-tight font-extrabold tracking-tighter truncate max-w-full px-0.5 ${
                        isExplored ? "text-orange-950" : "text-orange-950/60"
                      }`}>
                        {topic.label}
                      </h4>
                    </div>

                    {/* Sprout Indicator / Check */}
                    {isExplored ? (
                      <div className="text-[6px] text-emerald-800 bg-emerald-50 px-1 rounded-full font-sans font-bold border border-emerald-100/50 scale-90">
                        🌱
                      </div>
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                    )}

                    {/* Selection blinking dot */}
                    {isSelected && (
                      <div className="absolute top-0.5 right-0.5">
                        <span className="flex h-1.5 w-1.5 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-pink-500"></span>
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3.5 pt-2 border-t border-orange-50 flex justify-between items-center text-[10px] text-orange-300 font-medium">
            <span>Keep growing... 🍃</span>
            <span>Unlocks new memory jars</span>
          </div>
        </div>

        {/* Dynamic Mockup Prompt Card at the bottom of the canvas */}
        {selectedTopicId && (
          <div className="mt-4 max-w-md mx-auto w-full bg-gradient-to-br from-[#FCF9F5] to-orange-50/40 border border-pink-200/50 rounded-[28px] p-4 shadow-md relative overflow-hidden transition-all duration-300">
            {/* Soft pink highlight ring */}
            <div className="absolute -left-12 -top-12 w-28 h-28 bg-pink-100/40 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start justify-between gap-3 relative z-10">
              <div className="space-y-1 flex-1">
                <p className="text-xs sm:text-sm text-orange-950/80 leading-relaxed font-semibold">
                  Looks like the dice landed on <span className="text-pink-600 font-black">[{selectedTopicId}]</span> piece. Ready to explore this piece of you?
                </p>
              </div>
              <div className="shrink-0">
                <MascotStar className="h-14 w-14 animate-pulse duration-1000" />
              </div>
            </div>

            {/* List options exactly matching the left screenshot layout */}
            <div className="mt-4 space-y-2.5 relative z-10">
              {/* Option 1: Explore this piece */}
              <button
                onClick={() => onSelectTopic(selectedTopicId)}
                className="w-full flex items-center gap-3 py-2 px-3 bg-white/90 hover:bg-white rounded-2xl text-left border border-pink-100 hover:border-pink-300 hover:shadow-xs active:scale-98 transition-all group cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center text-[10px] text-pink-600 font-bold shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold text-orange-950 group-hover:text-pink-600">
                    Explore this piece of you
                  </span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-orange-300 group-hover:text-pink-400 group-hover:translate-x-0.5 transition-all" />
              </button>

              {/* Option 2: Roll again */}
              <button
                onClick={handleRollDice}
                disabled={isRolling}
                className="w-full flex items-center gap-3 py-2 px-3 bg-white/50 hover:bg-white/80 rounded-2xl text-left border border-orange-100 hover:border-pink-200 hover:shadow-xs active:scale-98 transition-all group cursor-pointer disabled:opacity-50"
              >
                <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[10px] text-orange-400 font-bold shrink-0">
                  <Dice5 className={`h-3 w-3 text-orange-500 ${isRolling ? "animate-spin" : ""}`} />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold text-orange-950/70 group-hover:text-orange-950">
                    {isRolling ? "Rolling dice..." : "Roll again"}
                  </span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-orange-300 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

