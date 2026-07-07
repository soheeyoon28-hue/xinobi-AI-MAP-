import React, { useState, useEffect } from "react";
import { Globe, Heart, Bookmark, Calendar, ArrowLeft, Star, Leaf, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { TopicId, TopicProgress, SavedSpecimen, FamTraits } from "./types";
import { getFullInitialProgress, INITIAL_SAVED_SPECIMENS, INITIAL_TRAITS, GROWTH_TIMELINE } from "./data";

// Sub components
import PiecesBoard from "./components/PiecesBoard";
import ConversationView from "./components/ConversationView";
import IdentityView from "./components/IdentityView";
import ArchiveView from "./components/ArchiveView";
import SquareView from "./components/SquareView";
import MascotFam from "./components/MascotFam";

export default function App() {
  // Navigation: bottom 3 tabs
  const [activeTab, setActiveTab] = useState<"square" | "my_fam" | "archive">("my_fam");
  
  // My Fam sub navigation (top toggle): "Pieces" | "Identity"
  const [myFamSubTab, setMyFamSubTab] = useState<"pieces" | "identity">("pieces");

  // Core data states
  const [progressList, setProgressList] = useState<TopicProgress[]>(() => getFullInitialProgress());
  const [savedList, setSavedList] = useState<SavedSpecimen[]>(() => INITIAL_SAVED_SPECIMENS);
  const [traits, setTraits] = useState<FamTraits>(INITIAL_TRAITS);

  // Active highlighted topic on board game board
  const [selectedBoardTopicId, setSelectedBoardTopicId] = useState<string | null>("About Me");

  // Active full screen conversation
  const [activeChatTopicId, setActiveChatTopicId] = useState<TopicId | null>(null);

  // Timeline snapshot overlay
  const [showTimeline, setShowTimeline] = useState(false);

  // Auto-dormancy warning simulation (framing inactivity as 'dormant' softly desaturated, never lost)
  const [isDormant, setIsDormant] = useState(false);

  // Toggle dormancy simulation for testing
  const toggleDormancy = () => {
    setIsDormant(!isDormant);
  };

  // Helper to save progressive self-disclosure details
  const handleSaveProgress = (topicId: TopicId, updatedFields: Partial<TopicProgress>) => {
    setProgressList((prevList) =>
      prevList.map((p) => {
        if (p.topicId === topicId) {
          const combined = { ...p, ...updatedFields };
          return combined;
        }
        return p;
      })
    );

    // Dynamic trait updates based on self-disclosure (gentle incremental changes)
    setTraits((prevTraits) => {
      const copy = { ...prevTraits };
      if (topicId === "About Me") {
        copy.reflective = Math.min(10, copy.reflective + 0.5);
        copy.expressive = Math.min(10, copy.expressive + 0.5);
      } else if (topicId === "Core Values") {
        copy.empathetic = Math.min(10, copy.empathetic + 0.5);
        copy.reflective = Math.min(10, copy.reflective + 0.5);
      } else if (topicId === "Fashion Style") {
        copy.expressive = Math.min(10, copy.expressive + 1);
      } else if (topicId === "Music Taste") {
        copy.selective = Math.min(10, copy.selective + 0.5);
      }
      return copy;
    });
  };

  // Saved fragment handler from public square
  const handleSaveSpecimen = (specimen: SavedSpecimen) => {
    setSavedList((prev) => [specimen, ...prev]);
  };

  const savedIds = savedList.map((s) => s.id);

  // Current active progress entry for active chat
  const activeProgress = progressList.find((p) => p.topicId === activeChatTopicId);

  return (
    <div className={`min-h-screen bg-[#F0EAE1] flex items-center justify-center font-sans p-0 md:p-4 selection:bg-pink-100 selection:text-pink-900 transition-all duration-700 ${
      isDormant ? "grayscale-35 contrast-95" : ""
    }`}>
      {/* Container simulating a mobile phone viewport */}
      <div className="w-full max-w-md h-screen md:h-[840px] bg-[#FCF9F5] shadow-2xl md:rounded-[40px] md:border-8 md:border-orange-950 overflow-hidden relative flex flex-col">
        
        {/* TOP STATUS BAR ACCENT */}
        <div className="bg-white px-6 pt-3 pb-1 flex justify-between items-center text-[11px] text-orange-950/40 font-mono select-none border-b border-orange-50/20">
          <span>Xinobi v1.0</span>
          <div className="w-24 h-4 bg-orange-950/90 rounded-full mx-2 hidden md:block" /> {/* Speaker cut mockup */}
          <div className="flex items-center gap-1.5">
            {isDormant && (
              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-sans font-bold flex items-center gap-0.5">
                🌙 Dormant Garden
              </span>
            )}
            <span>UTC 2026-07-06</span>
          </div>
        </div>

        {/* FULL SCREEN CHAT OVERLAY INTERACTION */}
        {activeChatTopicId && activeProgress ? (
          <ConversationView
            topicId={activeChatTopicId}
            progress={activeProgress}
            onBack={() => setActiveChatTopicId(null)}
            onSaveProgress={(fields) => handleSaveProgress(activeChatTopicId, fields)}
          />
        ) : (
          /* REGULAR TAB CONTROLS AND SCREENS */
          <>
            {/* CORE TITLE HEADER (Only rendered on non-chat screen layout) */}
            <div className="px-5 pt-4 pb-2 bg-white flex items-center justify-between select-none">
              <div>
                <h1 className="text-xl font-black text-orange-950 tracking-tight flex items-center gap-1.5">
                  Xinobi <span className="text-xs bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full border border-pink-200 font-bold font-mono">Prototype</span>
                </h1>
                <p className="text-xs text-orange-400 mt-0.5">
                  {activeTab === "my_fam" && "My AI Companion & Registry"}
                  {activeTab === "square" && "Inter-companion inspiration"}
                  {activeTab === "archive" && "Preserved self-disclosure museum"}
                </p>
              </div>

              {/* Garden Dormancy Toggle Simulation button */}
              <button
                onClick={toggleDormancy}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all border ${
                  isDormant
                    ? "bg-amber-100 text-amber-800 border-amber-200"
                    : "bg-orange-50 text-orange-500 border-orange-100 hover:bg-orange-100"
                }`}
                title="Toggle offline dormant look"
              >
                {isDormant ? "☀️ Wake Garden" : "💤 Simulate Dormant"}
              </button>
            </div>

            {/* TOP SUB-TAB CHROME FOR MY FAM TAB */}
            {activeTab === "my_fam" && (
              <div className="px-4 py-2.5 bg-white border-b border-orange-50/60 flex justify-center">
                <div className="flex p-0.5 bg-orange-50/80 rounded-xl w-full max-w-xs">
                  <button
                    onClick={() => setMyFamSubTab("pieces")}
                    className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                      myFamSubTab === "pieces"
                        ? "bg-white text-orange-950 shadow-sm"
                        : "text-orange-400 hover:text-orange-950"
                    }`}
                  >
                    🗺️ Garden Pieces
                  </button>
                  <button
                    onClick={() => setMyFamSubTab("identity")}
                    className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                      myFamSubTab === "identity"
                        ? "bg-white text-orange-950 shadow-sm"
                        : "text-orange-400 hover:text-orange-950"
                    }`}
                  >
                    🌸 Identity Avatar
                  </button>
                </div>
              </div>
            )}

            {/* ACTIVE SCREEN CONTENT STAGE WITH SLIGHT ENTRY ANIMATION */}
            <div className="flex-1 overflow-hidden relative">
              <motion.div
                key={`${activeTab}-${myFamSubTab}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {activeTab === "my_fam" && myFamSubTab === "pieces" && (
                  <PiecesBoard
                    progressList={progressList}
                    onSelectTopic={(id) => setActiveChatTopicId(id as TopicId)}
                    selectedTopicId={selectedBoardTopicId}
                    onSetSelectedTopicId={setSelectedBoardTopicId}
                    onOpenTimeline={() => setShowTimeline(true)}
                  />
                )}

                {activeTab === "my_fam" && myFamSubTab === "identity" && (
                  <IdentityView
                    progressList={progressList}
                    traits={traits}
                    onOpenTimeline={() => setShowTimeline(true)}
                  />
                )}

                {activeTab === "archive" && (
                  <ArchiveView
                    progressList={progressList}
                    savedList={savedList}
                    onSelectTopic={(id) => setActiveChatTopicId(id as TopicId)}
                  />
                )}

                {activeTab === "square" && (
                  <SquareView
                    onSaveSpecimen={handleSaveSpecimen}
                    savedIds={savedIds}
                  />
                )}
              </motion.div>
            </div>

            {/* PERSISTENT BOTTOM NAVIGATION TAB BAR */}
            <div className="absolute bottom-0 inset-x-0 bg-white border-t border-orange-100/60 shadow-[0_-4px_16px_rgba(253,244,233,0.4)] px-6 py-2.5 flex justify-between items-center z-40 select-none">
              {/* Tab 1: Square */}
              <button
                onClick={() => setActiveTab("square")}
                id="tab-square-btn"
                className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-2xl transition-all ${
                  activeTab === "square"
                    ? "bg-pink-100/60 text-pink-700 font-extrabold scale-105"
                    : "text-orange-400/80 hover:text-orange-950"
                }`}
              >
                <Globe className="h-5 w-5" />
                <span className="text-[10px] tracking-tight">Square</span>
              </button>

              {/* Tab 2: My Fam (Default Center) */}
              <button
                onClick={() => setActiveTab("my_fam")}
                id="tab-myfam-btn"
                className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-2xl transition-all ${
                  activeTab === "my_fam"
                    ? "bg-pink-100/60 text-pink-700 font-extrabold scale-105"
                    : "text-orange-400/80 hover:text-orange-950"
                }`}
              >
                <Heart className="h-5 w-5" />
                <span className="text-[10px] tracking-tight">My Fam</span>
              </button>

              {/* Tab 3: Archive */}
              <button
                onClick={() => setActiveTab("archive")}
                id="tab-archive-btn"
                className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-2xl transition-all ${
                  activeTab === "archive"
                    ? "bg-pink-100/60 text-pink-700 font-extrabold scale-105"
                    : "text-orange-400/80 hover:text-orange-950"
                }`}
              >
                <Bookmark className="h-5 w-5" />
                <span className="text-[10px] tracking-tight">Archive</span>
              </button>
            </div>
          </>
        )}

        {/* TIMELINE SNAPHOT HISTORY OVERLAY MODAL */}
        {showTimeline && (
          <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-[28px] max-w-sm w-full p-6 border border-orange-100/50 shadow-2xl space-y-4 animate-scaleUp">
              <div className="flex justify-between items-center border-b border-orange-50 pb-3">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-5 w-5 text-pink-400" />
                  <h4 className="text-sm font-black text-orange-950">
                    Past Growth Timeline
                  </h4>
                </div>
                <button
                  onClick={() => setShowTimeline(false)}
                  className="p-1 hover:bg-orange-50 rounded-full text-orange-400"
                >
                  ✕
                </button>
              </div>

              {/* Timeline snaking list snapshot */}
              <div className="space-y-5 relative pl-3 py-2">
                {/* Connecting line path visual */}
                <div className="absolute left-5 top-4 bottom-4 w-0.5 bg-dashed bg-pink-200" style={{ borderLeft: "2px dashed #FED7E2" }} />

                {GROWTH_TIMELINE.map((snap, i) => (
                  <div key={i} className="flex items-start gap-4 relative">
                    {/* Circle Node */}
                    <div className="w-4.5 h-4.5 rounded-full bg-white border-4 border-pink-400 shadow-sm relative z-10 flex-shrink-0 mt-0.5" />
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-orange-400 font-bold font-mono">
                          {snap.date}
                        </span>
                        <span className="text-[9px] bg-pink-100 text-pink-700 font-bold px-2 rounded-full font-sans uppercase scale-90">
                          {snap.stage}
                        </span>
                      </div>
                      <p className="text-[11px] text-orange-950/80 leading-relaxed">
                        {snap.summary}
                      </p>

                      {/* Display minor traits footprint in snapshot */}
                      <div className="flex gap-2 text-[8px] text-orange-400 font-mono font-semibold pt-1">
                        <span>Reflective: {snap.traits.reflective}/10</span>
                        <span>Empathetic: {snap.traits.empathetic}/10</span>
                        <span>Inquisitive: {snap.traits.inquisitive}/10</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowTimeline(false)}
                className="w-full py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-900 rounded-xl text-xs font-bold transition-all"
              >
                Close History Logs
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
