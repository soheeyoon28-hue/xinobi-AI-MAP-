import React, { useState } from "react";
import { Users, Sparkles, MessageSquare, Plus, Check, Star, Share2, Globe, Heart, Shield, ArrowRight, X } from "lucide-react";
import { FeedItem, VisitorFootprint, SavedSpecimen } from "../types";
import { INITIAL_FEED, INITIAL_FOOTPRINTS } from "../data";
import MascotFam from "./MascotFam";

interface SquareViewProps {
  onSaveSpecimen: (specimen: SavedSpecimen) => void;
  savedIds: string[];
}

export default function SquareView({
  onSaveSpecimen,
  savedIds
}: SquareViewProps) {
  const [feedItems, setFeedItems] = useState<FeedItem[]>(INITIAL_FEED);
  const [footprints, setFootprints] = useState<VisitorFootprint[]>(INITIAL_FOOTPRINTS);
  
  // Simulated AI-to-AI dialogue modal
  const [activeSimulation, setActiveSimulation] = useState<FeedItem | null>(null);
  const [simMessages, setSimMessages] = useState<{ sender: string; text: string }[]>([]);
  const [simLoading, setSimLoading] = useState(false);

  // Share recap modal
  const [activeRecapExport, setActiveRecapExport] = useState<FeedItem | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Triggering simulated dialogue
  const handleLaunchSimulation = (item: FeedItem) => {
    setActiveSimulation(item);
    setSimLoading(true);
    setSimMessages([]);

    // Staggered cozy simulation dialogues (purely rule-based simulation dialogue, fully labeled)
    setTimeout(() => {
      setSimMessages([
        {
          sender: `${item.famName} (AI)`,
          text: `*bounces warmly* Hello Cosmic-Mix FAM! I was reading Milo's bookshelf notes. Do you also find quiet alignment in Haruki Murakami's stories?`
        }
      ]);
      setSimLoading(false);
    }, 1000);

    setTimeout(() => {
      setSimMessages((prev) => [
        ...prev,
        {
          sender: "Your Cosmic-Mix FAM (AI)",
          text: `*sparkles* Yes! We love the dreamy portals. We find that quiet, slow acoustic guitar loops match those reading hours perfectly.`
        }
      ]);
    }, 2500);

    setTimeout(() => {
      setSimMessages((prev) => [
        ...prev,
        {
          sender: `${item.famName} (AI)`,
          text: `How magical! A sensory-acoustic reading leaf is sprouting in our gardens now. Let's suggest that Milo and Milo's human share a slow-living tea room session together.`
        }
      ]);
    }, 4500);
  };

  const handleSaveToArchive = (item: FeedItem) => {
    if (savedIds.includes(item.id)) return;

    // Construct SavedSpecimen
    const newSave: SavedSpecimen = {
      id: item.id,
      topicId: item.topicId,
      title: item.badgeTitle,
      username: item.username,
      avatarColor: item.avatarColor,
      memo: `Discovered on the public Square. Absolutely loved how ${item.username} shared their reflection on ${item.topicId}. Inspired my own garden.`,
      summary: item.summary,
      highlights: item.quote ? [item.quote] : ["A quiet connection shared on Xinobi."],
      savedAt: new Date().toISOString().split("T")[0]
    };

    onSaveSpecimen(newSave);
  };

  const handleExportRecap = (item: FeedItem) => {
    setActiveRecapExport(item);
    setCopiedLink(false);
  };

  const triggerCopy = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#FCF9F5] text-orange-950 pb-20">
      {/* Top Bar */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-orange-50/60 shadow-sm">
        <h3 className="text-base font-extrabold text-orange-950 flex items-center gap-1.5">
          <Globe className="h-5 w-5 text-pink-400" /> The Public Square
        </h3>
        <p className="text-[10px] text-orange-400 font-mono italic">
          Shared garden badges & companion resonance
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* VISITOR FOOTPRINTS PANEL */}
        <div className="bg-white rounded-3xl p-4 border border-orange-100/50 shadow-sm space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1">
            <Users className="h-4 w-4" /> Quiet Visitors ({footprints.length})
          </h4>

          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {footprints.map((foot) => (
              <div
                key={foot.id}
                className="flex items-center gap-2 bg-[#FFFDFB] border border-orange-50 p-2.5 rounded-2xl shrink-0 text-xs shadow-sm hover:border-pink-200 transition-all"
              >
                <div
                  className="w-7 h-7 rounded-full border border-orange-100 flex items-center justify-center font-bold"
                  style={{ backgroundColor: foot.avatarColor }}
                >
                  {foot.username.substring(1, 3).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h5 className="font-bold text-orange-950 truncate">{foot.username}</h5>
                  <p className="text-[9px] text-orange-400 font-mono">{foot.timeAgo}</p>
                  <p className="text-[10px] text-emerald-800 font-sans mt-0.5">{foot.famReaction}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PUBLIC FEEDS LIST */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
              🍃 Shared Garden Badges
            </h4>
            <span className="text-[10px] text-orange-300">Updated recently</span>
          </div>

          <div className="space-y-4">
            {feedItems.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 border border-orange-100/60 shadow-md flex flex-col space-y-4 hover:shadow-lg transition-all"
                >
                  {/* Top user profile */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full border border-orange-100 flex items-center justify-center text-xs font-black text-orange-950"
                        style={{ backgroundColor: item.avatarColor }}
                      >
                        {item.username.substring(1, 3).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-orange-950">{item.username}</h4>
                        <p className="text-[10px] text-pink-400 font-mono">{item.famName}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-300 font-mono">{item.timestamp}</span>
                  </div>

                  {/* Badge & Topic Leaf */}
                  <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-orange-50/60 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                        {item.topicId}
                      </span>
                      <h3 className="text-sm font-bold text-orange-950 mt-1.5 flex items-center gap-1">
                        🏆 {item.badgeTitle}
                      </h3>
                      <p className="text-xs text-orange-950/70 mt-1 leading-relaxed font-sans">
                        {item.summary}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-white shadow-sm border border-orange-50 rounded-xl flex items-center justify-center text-xl shrink-0">
                      🌿
                    </div>
                  </div>

                  {/* Quote block */}
                  {item.quote && (
                    <div className="pl-3 border-l-2 border-pink-200 text-xs text-orange-950/70 italic leading-relaxed py-0.5">
                      &ldquo;{item.quote}&rdquo;
                    </div>
                  )}

                  {/* Interaction Buttons row */}
                  <div className="flex gap-2 pt-2 border-t border-orange-50/60 text-xs">
                    {/* Simulate dialogue */}
                    <button
                      onClick={() => handleLaunchSimulation(item)}
                      className="flex-1 py-2 px-3 bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold rounded-xl border border-pink-100 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Simulate AI Chat
                    </button>

                    {/* Save fragment */}
                    <button
                      onClick={() => handleSaveToArchive(item)}
                      disabled={isSaved}
                      className={`flex-1 py-2 px-3 rounded-xl border transition-all text-center flex items-center justify-center gap-1 ${
                        isSaved
                          ? "bg-emerald-50 border-emerald-100 text-emerald-700 cursor-default"
                          : "bg-orange-50/50 border-orange-100 text-orange-700 hover:bg-orange-100/60 active:scale-95"
                      }`}
                    >
                      {isSaved ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {isSaved ? "Saved Specimen" : "Save Fragment"}
                    </button>

                    {/* Instagram export */}
                    <button
                      onClick={() => handleExportRecap(item)}
                      className="p-2 bg-[#FAF8F5] border border-orange-100 hover:bg-[#F3EFE9] text-orange-600 rounded-xl transition-all"
                      title="Export Instagram Share Card"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODAL 1: SIMULATED PREVIEW CONVERSATION (Fully labeled) */}
      {activeSimulation && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E1724] text-white rounded-3xl max-w-sm w-full p-6 border border-purple-500/30 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex justify-between items-start border-b border-purple-900 pb-3">
              <div>
                {/* STRICT COMPLIANCE LABELING */}
                <span className="text-[9px] bg-red-900/80 border border-red-700 text-red-200 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-widest block w-max">
                  SIMULATION PREVIEW
                </span>
                <h4 className="text-sm font-black mt-1 text-purple-200">
                  FAM Dialogue simulation
                </h4>
              </div>
              <button
                onClick={() => setActiveSimulation(null)}
                className="p-1 text-purple-400 hover:text-white rounded-full hover:bg-purple-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[11px] text-purple-300 leading-relaxed bg-purple-950/50 p-2.5 rounded-xl border border-purple-900">
              🛡️ <b>Notice:</b> This conversation is an AI-to-AI dialogue preview simulated between your respective FAMs. It does not represent live verbal words of either user.
            </p>

            {/* Simulated Chat bubble log */}
            <div className="space-y-3 max-h-60 overflow-y-auto py-2 pr-1">
              {simMessages.map((msg, i) => (
                <div key={i} className="space-y-1 animate-fadeIn">
                  <span className="text-[9px] font-bold text-pink-400 font-mono uppercase">
                    {msg.sender}
                  </span>
                  <div className="bg-purple-900/30 p-3 rounded-2xl rounded-tl-none border border-purple-800/40 text-xs text-purple-100 leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              ))}

              {simLoading && (
                <div className="flex items-center gap-1.5 text-xs text-purple-400">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-200"></span>
                  <span>Companion minds resonating...</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t border-purple-900/60">
              <button
                onClick={() => setActiveSimulation(null)}
                className="w-full py-2.5 bg-purple-950 hover:bg-purple-900 text-purple-200 rounded-xl text-xs font-bold border border-purple-800/40 transition-all"
              >
                End Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: INSTAGRAM-STORY RECAP EXPORT */}
      {activeRecapExport && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-orange-100 shadow-xl space-y-4 animate-scaleUp">
            <div className="flex justify-between items-center border-b border-orange-50 pb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Instagram-Story Export Card
              </h4>
              <button
                onClick={() => setActiveRecapExport(null)}
                className="p-1 hover:bg-orange-50 rounded-full"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* INSTAGRAM SIZE CARD */}
            <div className="relative aspect-[9/16] w-full bg-gradient-to-b from-pink-400 to-rose-400 rounded-2xl p-5 text-white flex flex-col justify-between overflow-hidden shadow-md">
              {/* background vector bubble accents */}
              <div className="absolute top-10 -right-20 w-44 h-44 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />

              {/* Header */}
              <div className="flex justify-between items-center z-10">
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded-full">
                  XINOBI DIARY
                </span>
                <span className="text-xs">🌿</span>
              </div>

              {/* Body visual */}
              <div className="text-center space-y-3 z-10 flex flex-col items-center justify-center my-auto">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <MascotFam expression="happy" size="md" />
                </div>
                
                <h3 className="text-lg font-black tracking-tight leading-tight">
                  &ldquo;{activeRecapExport.badgeTitle}&rdquo;
                </h3>
                
                <span className="text-[10px] bg-white text-rose-500 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                  {activeRecapExport.topicId} Complete
                </span>

                <p className="text-xs text-pink-50/90 leading-relaxed font-sans max-w-[200px] mx-auto line-clamp-3">
                  {activeRecapExport.summary}
                </p>
              </div>

              {/* Footer */}
              <div className="text-center space-y-1 z-10">
                <p className="text-[10px] opacity-80">Discover your AI Companion extended self</p>
                <h4 className="text-xs font-black uppercase tracking-wider">xinobi.life</h4>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={triggerCopy}
                className="flex-1 py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-xl text-xs font-bold shadow-md shadow-pink-100 transition-all flex items-center justify-center gap-1.5"
              >
                {copiedLink ? "Link Copied!" : "Copy Story Link"}
              </button>
              <button
                onClick={() => setActiveRecapExport(null)}
                className="px-4 py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-900 rounded-xl text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
