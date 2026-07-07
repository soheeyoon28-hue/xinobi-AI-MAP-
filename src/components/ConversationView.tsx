import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, Lock, Globe, MessageSquare, Sparkles, Send, CheckCircle, ChevronRight, Bookmark } from "lucide-react";
import { TopicId, ChatMessage, QuickReply, TopicProgress, GrowthStage } from "../types";
import MascotFam from "./MascotFam";

interface ConversationViewProps {
  topicId: TopicId;
  progress: TopicProgress;
  onBack: () => void;
  onSaveProgress: (updated: Partial<TopicProgress>) => void;
}

const STAGES_LIST: { name: GrowthStage; icon: string }[] = [
  { name: "Seed", icon: "🌱" },
  { name: "Sprout", icon: "🌿" },
  { name: "Bloom", icon: "🌸" },
  { name: "Fruit", icon: "🍋" },
  { name: "Crystal", icon: "💎" }
];

const SproutingSeedMascot = () => (
  <div className="relative w-11 h-11 bg-amber-50 border border-orange-200/50 rounded-full flex items-center justify-center shadow-xs overflow-hidden">
    {/* Floating pink flowers */}
    <span className="absolute -top-1 -right-0.5 text-[9px] animate-bounce">🌸</span>
    <span className="absolute -bottom-1 -left-0.5 text-[8px] animate-pulse">🌸</span>
    {/* The cute body with sunglasses */}
    <svg viewBox="0 0 100 100" className="w-8 h-8">
      {/* Base body */}
      <path
        d="M 50 15 C 25 15 25 80 50 85 C 75 80 75 15 50 15 Z"
        fill="#FFB6C1"
        stroke="#FF7B9C"
        strokeWidth="3.5"
      />
      {/* Sunglasses */}
      <rect x="28" y="42" width="18" height="10" rx="3" fill="#3D201A" />
      <rect x="54" y="42" width="18" height="10" rx="3" fill="#3D201A" />
      <line x1="46" y1="46" x2="54" y2="46" stroke="#3D201A" strokeWidth="4" />
      {/* Blush cheeks */}
      <ellipse cx="28" cy="58" rx="4" ry="2.5" fill="#FF7B9C" opacity="0.8" />
      <ellipse cx="72" cy="58" rx="4" ry="2.5" fill="#FF7B9C" opacity="0.8" />
      {/* Smile */}
      <path d="M 47 60 Q 50 63 53 60" fill="none" stroke="#3D201A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  </div>
);

export default function ConversationView({
  topicId,
  progress,
  onBack,
  onSaveProgress
}: ConversationViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<QuickReply[]>([]);
  const [inputText, setInputText] = useState("");
  const [step, setStep] = useState(0);
  const [isPublic, setIsPublic] = useState(progress.isPublic);
  const [isLoading, setIsLoading] = useState(false);

  // Seed planting animation states
  const [isPlanting, setIsPlanting] = useState(true);
  const [plantingProgress, setPlantingProgress] = useState(0);

  // Peak-end recap states
  const [recapMode, setRecapMode] = useState(false);
  const [recapLoading, setRecapLoading] = useState(false);
  const [recapSummary, setRecapSummary] = useState("");
  const [recapStage, setRecapStage] = useState<GrowthStage>("Sprout");
  const [proposedQuotes, setProposedQuotes] = useState<{ text: string; approved: boolean }[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Seed planting animation effect
  useEffect(() => {
    setIsPlanting(true);
    setPlantingProgress(0);
    
    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds
    
    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progressPercent = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setPlantingProgress(progressPercent);
      
      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        setIsPlanting(false);
      }
    };
    
    const animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [topicId]);

  // Initial trigger
  useEffect(() => {
    // Let's load the initial warm welcoming message from FAM
    fetchNextTurn([], 0);
  }, [topicId]);

  const fetchNextTurn = async (currentMessages: ChatMessage[], currentStep: number) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId,
          messages: currentMessages,
          step: currentStep
        })
      });
      const data = await response.json();
      
      const newFamMessage: ChatMessage = {
        id: `msg-${Date.now()}-fam`,
        sender: "fam",
        text: data.text || `Tell me more, dear friend.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, newFamMessage]);
      
      // Map quick replies
      if (data.suggestions) {
        setSuggestions(data.suggestions.map((s: any, idx: number) => ({
          id: `qr-${idx}-${Date.now()}`,
          text: s.text,
          insight: s.insight,
          resonance: s.resonance || (idx === 0 ? "Heartwarm Resonance" : undefined)
        })));
      } else {
        setSuggestions([]);
      }
    } catch (err) {
      console.error("Failed to fetch FAM response:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText("");
    setSuggestions([]);

    const nextStep = step + 1;
    setStep(nextStep);

    // Fetch FAM response for this input
    await fetchNextTurn(updatedMessages, nextStep);
  };

  const handleTapSuggestion = (suggestion: QuickReply) => {
    handleSendMessage(suggestion.text);
  };

  // Triggers Peak-End recap mode before returning
  const handleExitAndRecap = async () => {
    // If the conversation is too short, just back out gently, otherwise build the capsule
    if (messages.length < 2) {
      onBack();
      return;
    }

    setRecapMode(true);
    setRecapLoading(true);

    try {
      const response = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId,
          messages: messages.filter(m => m.sender === "user")
        })
      });
      const data = await response.json();

      setRecapSummary(data.summary || `A quiet moment spent exploring ${topicId} with FAM.`);
      setRecapStage((data.growthStage as GrowthStage) || "Sprout");
      
      if (data.highlights) {
        setProposedQuotes(data.highlights.map((h: string) => ({
          text: h,
          approved: true // Default checked, user confirms
        })));
      } else {
        setProposedQuotes([]);
      }
    } catch (err) {
      console.error("Recap synthesis failed:", err);
      // fallback
      setRecapSummary(`You explored your unique taste and alignment regarding ${topicId}.`);
      setProposedQuotes([{ text: "A quiet moment spent reflecting with FAM.", approved: true }]);
    } finally {
      setRecapLoading(false);
    }
  };

  // User confirms the final highlights and saves the specimen
  const handleFinalSealCapsule = () => {
    const finalApprovedHighlights = proposedQuotes
      .filter((q) => q.approved)
      .map((q) => q.text);

    onSaveProgress({
      explored: true,
      growthStage: recapStage,
      isPublic: isPublic,
      summary: recapSummary,
      highlights: finalApprovedHighlights,
      lastActivity: new Date().toISOString().split("T")[0],
      disclosureCount: progress.disclosureCount + 1
    });

    onBack();
  };

  const toggleQuote = (idx: number) => {
    setProposedQuotes((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, approved: !q.approved } : q))
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#FAF6F0] text-orange-950">
      {/* HEADER SECTION - Beautiful back button, active topic header, and custom segmented pill */}
      <div className="px-4 py-3 bg-white border-b border-orange-100/40 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExitAndRecap}
            className="p-2 bg-[#FAF8F5] border border-orange-100 hover:bg-orange-50 rounded-full transition-all active:scale-95 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-orange-700" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-orange-400/80 uppercase tracking-widest font-sans">Topic Piece</span>
              <span className="w-1 h-1 rounded-full bg-pink-400" />
              <h3 className="text-xs sm:text-sm font-black text-orange-950">
                {topicId}
              </h3>
            </div>
            <p className="text-[9px] text-orange-400 font-mono">
              Quiet dialogue with FAM
            </p>
          </div>
        </div>

        {/* Customized Public / Private Segmented Toggle Pill */}
        <div className="flex items-center">
          <div className="flex bg-[#FAF6F0] p-0.5 rounded-full border border-orange-100/60 shadow-inner">
            <button
              onClick={() => setIsPublic(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                isPublic
                  ? "bg-white text-orange-950 border border-orange-200/50 shadow-xs"
                  : "text-orange-400 hover:text-orange-950"
              }`}
            >
              <Globe className="h-2.5 w-2.5 shrink-0" /> Public
            </button>
            <button
              onClick={() => setIsPublic(false)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                !isPublic
                  ? "bg-white text-orange-950 border border-orange-200/50 shadow-xs"
                  : "text-orange-400 hover:text-orange-950"
              }`}
            >
              <Lock className="h-2.5 w-2.5 shrink-0" /> Private
            </button>
          </div>
        </div>
      </div>

      {/* SPROUTING SEED PROGRESS BANNER - With dynamic planting animation & cute seed with sunglasses */}
      <div className="px-4 py-2.5 bg-[#FAF3E5]/70 border-b border-orange-100 flex items-center justify-between">
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-orange-950">
            <span className="animate-pulse">🌱</span>
            <span>
              {isPlanting 
                ? `Planting ${topicId} seed in your mind...` 
                : `${topicId} seed is sprouting beautifully!`}
            </span>
          </div>
          {/* Custom micro progress bar */}
          <div className="w-full max-w-xs bg-orange-100/40 rounded-full h-2 overflow-hidden border border-orange-200/20 relative">
            <div
              className={`h-full rounded-full transition-all ease-out duration-300 ${
                isPlanting ? "bg-pink-400" : "bg-emerald-400"
              }`}
              style={{ width: `${isPlanting ? plantingProgress : 100}%` }}
            />
          </div>
        </div>
        
        {/* Cute blooming seed with pink flowers and sunglasses illustration on the right */}
        <div className="shrink-0 pl-2">
          <SproutingSeedMascot />
        </div>
      </div>

      {/* CONVERSATION INTERACTIVE CHAT */}
      {!recapMode ? (
        <>
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
            {messages.map((msg, index) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id || index}
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  {/* Mascot / Avatar indicator */}
                  {!isUser ? (
                    <MascotFam
                      expression={isLoading && index === messages.length - 1 ? "thinking" : "talking"}
                      size="sm"
                      className="mt-1 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-xl bg-orange-200/70 border border-orange-300/40 flex items-center justify-center text-xs font-bold text-orange-900 mt-1 shadow-xs">
                      Me
                    </div>
                  )}

                  <div className="flex flex-col">
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-xs transition-all ${
                        isUser
                          ? "bg-gradient-to-br from-orange-100 to-orange-50 text-orange-950 rounded-tr-none border border-orange-100/50"
                          : "bg-white text-orange-950 rounded-tl-none border border-pink-50"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span
                      className={`text-[9px] text-orange-300 font-mono mt-1 ${
                        isUser ? "text-right" : "text-left"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* FAM thinking bubble */}
            {isLoading && (
              <div className="flex items-start gap-2.5 max-w-[80%] mr-auto">
                <MascotFam expression="thinking" size="sm" className="mt-1" />
                <div className="px-4 py-3 bg-white text-orange-900/60 rounded-2xl rounded-tl-none border border-pink-50 text-sm shadow-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* CHIP SUGGESTIONS BAR - Custom styled Match Rate cards with unique design & pink star companion */}
          {suggestions.length > 0 && !isLoading && (
            <div className="px-4 py-4 bg-gradient-to-t from-[#FAF6F0] via-[#FAF6F0] to-transparent border-t border-orange-100/30 space-y-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                <span>⭐</span> Suggested insights for your FAM persona:
              </span>
              <div className="flex flex-col gap-3 max-h-60 overflow-y-auto scrollbar-none">
                {suggestions.map((s, idx) => {
                  const matchPercentage = 95 - (idx * 7);
                  const isStyleTopic = topicId === "Fashion Style" || topicId === "Aesthetic";
                  const cardTitle = isStyleTopic 
                    ? `Style: ${s.text}`
                    : `Alignment: ${s.text}`;

                  return (
                    <button
                      key={s.id}
                      onClick={() => handleTapSuggestion(s)}
                      className="w-full flex items-center justify-between p-4 bg-[#FFEFEF]/30 hover:bg-[#FFEFEF]/80 border border-pink-100/50 hover:border-pink-300/80 rounded-[22px] text-left shadow-xs transition-all hover:shadow-sm hover:-translate-y-0.5 active:scale-98 group shrink-0 relative overflow-hidden cursor-pointer"
                    >
                      {/* Left: Star Mascot and Custom Recommendation Meta */}
                      <div className="flex items-start gap-3.5 flex-1">
                        <div className="shrink-0 mt-0.5">
                          <svg viewBox="0 0 100 100" className="h-9 w-9">
                            <path
                              d="M 50 10 L 61 35 L 88 35 L 66 52 L 75 78 L 50 62 L 25 78 L 34 52 L 12 35 L 39 35 Z"
                              fill="#FFC0CB"
                              stroke="#FF69B4"
                              strokeWidth="3.5"
                            />
                            <circle cx="42" cy="46" r="3.5" fill="#3E2723" />
                            <circle cx="58" cy="46" r="3.5" fill="#3E2723" />
                            <ellipse cx="36" cy="52" rx="4" ry="2" fill="#FF69B4" opacity="0.8" />
                            <ellipse cx="64" cy="52" rx="4" ry="2" fill="#FF69B4" opacity="0.8" />
                            <path d="M 47 54 Q 50 57 53 54" fill="none" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-black text-orange-950 group-hover:text-pink-600 transition-colors">
                            {cardTitle}
                          </h4>
                          <p className="text-[9px] text-pink-500 font-extrabold font-mono uppercase tracking-wider">
                            Match Rate: {matchPercentage}%
                          </p>
                          <p className="text-[11px] text-orange-950/70 font-semibold leading-relaxed">
                            • {s.insight}
                          </p>
                        </div>
                      </div>

                      {/* Right: Resonance airplane icon from mockup */}
                      <div className="shrink-0 pl-2">
                        <span className="p-2 bg-white/95 group-hover:bg-pink-100 rounded-full text-pink-500 group-hover:text-pink-600 transition-all flex items-center justify-center shadow-xs">
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 2L11 13" />
                            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                          </svg>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHAT INPUT FIELD FOOTER */}
          <div className="p-4 bg-white border-t border-orange-100/60 shadow-inner flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputText)}
              placeholder="Share your quiet disclosure..."
              className="flex-1 bg-[#FAF8F5] border border-orange-100 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-pink-300 text-orange-950"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              disabled={!inputText.trim() || isLoading}
              className="p-3 bg-pink-400 text-white rounded-xl hover:bg-pink-500 shadow-md shadow-pink-100 disabled:opacity-50 transition-all flex items-center justify-center shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
            <button
              onClick={handleExitAndRecap}
              id="finish-conv-btn"
              className="px-3 py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-800 rounded-xl text-xs font-bold font-sans transition-all"
            >
              Finish
            </button>
          </div>
        </>
      ) : (
        /* PEAK-END COZY RECAP MODE (No disruptive popups, gentle review before saving) */
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 bg-radial-gradient from-amber-50/40 via-transparent to-transparent flex flex-col justify-center">
          {recapLoading ? (
            <div className="text-center space-y-3 flex flex-col items-center justify-center py-20">
              <MascotFam expression="thinking" size="lg" />
              <p className="text-sm font-semibold text-orange-600 animate-pulse">
                Placing your memories inside the glass jar... 🍯
              </p>
              <p className="text-xs text-orange-400 max-w-xs leading-relaxed">
                FAM is writing a beautiful museum placard summary of your self-disclosures.
              </p>
            </div>
          ) : (
            <div className="max-w-md mx-auto w-full space-y-6">
              {/* Mascot Curator Heading */}
              <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-pink-100 shadow-sm">
                <MascotFam expression="curator" size="sm" />
                <div>
                  <h4 className="text-sm font-bold text-orange-950">
                    FAM curated a new specimen!
                  </h4>
                  <p className="text-xs text-orange-400 mt-0.5 leading-relaxed">
                    &ldquo;Thank you for sharing your quiet truths. Review what we discovered today before we seal it in the gallery.&rdquo;
                  </p>
                </div>
              </div>

              {/* The Museum Placard Capsule Card */}
              <div className="bg-white rounded-3xl p-5 border border-orange-100/80 shadow-md space-y-4">
                <div className="flex justify-between items-start border-b border-orange-50 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-pink-400 uppercase">
                      museum capsule
                    </span>
                    <h3 className="text-base font-bold text-orange-950 mt-0.5">
                      Specimen: {topicId}
                    </h3>
                  </div>
                  <span className="text-2xl">🍯</span>
                </div>

                {/* Summary Caption */}
                <div className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-orange-50">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 block mb-1">
                    placard description
                  </span>
                  <p className="text-xs text-orange-950 leading-relaxed italic">
                    &ldquo;{recapSummary}&rdquo;
                  </p>
                </div>

                {/* Growth Stage recommendation */}
                <div className="flex items-center justify-between text-xs bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-xl text-emerald-800">
                  <span className="font-semibold">Recommended Growth Stage:</span>
                  <span className="font-bold flex items-center gap-1 text-emerald-700 bg-white border border-emerald-200/50 px-2.5 py-0.5 rounded-full">
                    {STAGES_LIST.find((s) => s.name === recapStage)?.icon} {recapStage}
                  </span>
                </div>

                {/* Proposed Highlight Quotes with Checkboxes */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 block">
                    ✨ proposed highlight quotes (check to confirm):
                  </span>

                  {proposedQuotes.length > 0 ? (
                    proposedQuotes.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleQuote(idx)}
                        className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left border transition-all text-xs leading-relaxed ${
                          q.approved
                            ? "bg-orange-50 border-orange-200 text-orange-950"
                            : "bg-white border-gray-100 text-gray-400 opacity-60"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={q.approved}
                          onChange={() => {}} // Handled by outer button tap
                          className="mt-0.5 accent-pink-500 rounded border-gray-300"
                        />
                        <span>&ldquo;{q.text}&rdquo;</span>
                      </button>
                    ))
                  ) : (
                    <p className="text-[11px] text-gray-400 italic">
                      No explicit disclosure quotes extracted. You can always add details in future visits.
                    </p>
                  )}
                </div>
              </div>

              {/* ACTION FOOTER */}
              <div className="flex gap-3">
                <button
                  onClick={handleFinalSealCapsule}
                  id="seal-capsule-btn"
                  className="flex-1 py-3.5 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white text-sm font-bold rounded-2xl shadow-md shadow-pink-200/50 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <Bookmark className="h-4 w-4" /> Seal & Save to Archive
                </button>
                <button
                  onClick={() => setRecapMode(false)}
                  className="px-4 py-3.5 bg-[#FAF8F5] border border-orange-100 hover:bg-[#F3EFE9] rounded-2xl text-xs font-bold text-orange-950 active:scale-95 transition-all"
                >
                  Go Back
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
