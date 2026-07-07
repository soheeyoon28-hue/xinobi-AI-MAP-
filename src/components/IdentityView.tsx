import React, { useState } from "react";
import { FolderHeart, Sparkles, User, Users, Heart, Star, CheckCircle, Info, Calendar } from "lucide-react";
import { FamTraits, MatchedFam, TopicProgress } from "../types";
import { INITIAL_MATCHES } from "../data";
import MascotFam from "./MascotFam";

interface IdentityViewProps {
  progressList: TopicProgress[];
  traits: FamTraits;
  onOpenTimeline: () => void;
}

interface FormationFolder {
  id: string;
  label: string;
  tag: string;
  unlocked: boolean;
  color: string;
  icon: string;
  source: string;
}

export default function IdentityView({
  progressList,
  traits,
  onOpenTimeline
}: IdentityViewProps) {
  const [secondaryTab, setSecondaryTab] = useState<"Ideal ME" | "Matched FAMs">("Ideal ME");
  const [selectedFolder, setSelectedFolder] = useState<FormationFolder | null>(null);
  const [unlockedNodes, setUnlockedNodes] = useState<string[]>(["node-1"]);

  // Calculate hexagon points for the radar chart (r is trait score 0-10, scale factor 4)
  const maxRadius = 40;
  const cx = 100;
  const cy = 100;

  // Regular Hexagon angles: 0, 60, 120, 180, 240, 300 degrees
  const getHexCoords = (score: number, angleIndex: number) => {
    const angleRad = (angleIndex * 60 - 90) * (Math.PI / 180);
    const r = (score / 10) * maxRadius;
    const x = cx + r * Math.cos(angleRad);
    const y = cy + r * Math.sin(angleRad);
    return { x, y };
  };

  // Trait Keys & Labels
  const traitDefs: { key: keyof FamTraits; label: string; index: number }[] = [
    { key: "inquisitive", label: "Inquisitive", index: 0 },
    { key: "empathetic", label: "Empathetic", index: 1 },
    { key: "selective", label: "Selective", index: 2 },
    { key: "connected", label: "Connected", index: 3 },
    { key: "reflective", label: "Reflective", index: 4 },
    { key: "expressive", label: "Expressive", index: 5 }
  ];

  // Radar polygon points
  const pointsString = traitDefs
    .map((d) => {
      const score = traits[d.key];
      const { x, y } = getHexCoords(score, d.index);
      return `${x},${y}`;
    })
    .join(" ");

  // Nested hexagon rings coordinates
  const getRingPoints = (level: number) => {
    return traitDefs
      .map((d) => {
        const { x, y } = getHexCoords(level, d.index);
        return `${x},${y}`;
      })
      .join(" ");
  };

  // Formation folders definitions
  const folders: FormationFolder[] = [
    {
      id: "folder-1",
      label: "Deep Share",
      tag: "Intimate bond creation",
      unlocked: true,
      color: "bg-pink-100 hover:bg-pink-200 border-pink-200 text-pink-700",
      icon: "🌸",
      source: "Formed by 3 rich self-disclosure conversations about 'Core Values' and 'About Me'."
    },
    {
      id: "folder-2",
      label: "Strong-tie",
      tag: "Careful selectiveness",
      unlocked: true,
      color: "bg-amber-100 hover:bg-amber-200 border-amber-200 text-amber-700",
      icon: "🌾",
      source: "Formed by choosing private settings and high selectivity answer in family/friend questions."
    },
    {
      id: "folder-3",
      label: "Maximal",
      tag: "Expressive detailer",
      unlocked: true,
      color: "bg-purple-100 hover:bg-purple-200 border-purple-200 text-purple-700",
      icon: "🔮",
      source: "Formed by entering custom long-form text answers in childhood reflections."
    },
    {
      id: "folder-4",
      label: "???",
      tag: "Undiscovered trait",
      unlocked: false,
      color: "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed",
      icon: "🔒",
      source: "Will unlock once your 'Daily Routine' and 'Self-Care List' topics are fully bloomed."
    }
  ];

  // Aspiration nodes for Ideal Me
  const aspirationNodes = [
    {
      id: "node-1",
      title: "Fashion Bloom",
      desc: "Ready to express your authentic style silhouette to the world.",
      encouragement: "You are actively aligning your attire with your internal values. Gentle strides!",
      cost: "Explore Fashion more"
    },
    {
      id: "node-2",
      title: "Childhood Reconciliation",
      desc: "Unlock quiet peace in looking back at your roots.",
      encouragement: "A beautiful garden has deep roots. Revisit childhood memories to unlock this node.",
      cost: "Explore Childhood topic"
    },
    {
      id: "node-3",
      title: "Boundless Gratitude",
      desc: "Expand the reflective stardust in your evening logs.",
      encouragement: "Finding magic in small raindrops or warm tea steam will solidify your daily balance.",
      cost: "Explore Gratitude topic"
    }
  ];

  const handleUnlockNode = (id: string) => {
    if (!unlockedNodes.includes(id)) {
      setUnlockedNodes([...unlockedNodes, id]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FAF6F0] text-orange-950 pb-20">
      {/* Top Header Panel (matching Pieces Board layout exactly for flawless transitions) */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-orange-50/60 shadow-sm flex items-center justify-between">
        <span className="text-sm font-extrabold tracking-tight text-orange-950">
          Character Registry
        </span>
        <button
          onClick={onOpenTimeline}
          id="open-timeline-identity-btn"
          className="p-2 text-orange-400 hover:text-pink-400 hover:bg-pink-50 rounded-full transition-colors flex items-center gap-1 text-xs font-semibold"
          title="Past Growth Timeline"
        >
          <Calendar className="h-4 w-4" />
          <span>Timeline</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        {/* THE CHARACTER CARD (TITLED COSMIC-MIX FAM) */}
        <div className="max-w-md mx-auto bg-white rounded-3xl p-5 border border-orange-100/60 shadow-md relative overflow-hidden">
          {/* Decorative subtle stardust background */}
          <div className="absolute top-0 right-0 p-3 text-lg opacity-40">✨</div>

          {/* Title */}
          <div className="text-center mb-1">
            <h3 className="text-lg font-black text-orange-950 tracking-tight">
              Cosmic-Mix FAM
            </h3>
            <p className="text-xs text-orange-400 font-mono italic">
              Your extended identity avatar
            </p>
          </div>

          {/* Visual Display Center */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 py-3">
            {/* Mascot in Circle */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-pink-50 to-orange-50 flex items-center justify-center border-2 border-dashed border-pink-100">
                <MascotFam expression="happy" size="lg" />
              </div>
            </div>

            {/* Custom SVG Hexagonal Radar Chart */}
            <div className="relative w-44 h-44 bg-pink-50/20 rounded-full flex items-center justify-center border border-pink-100/30">
              <svg width="180" height="180" className="drop-shadow-sm">
                <g transform="translate(0, 0)">
                  {/* Radar Rings (grid lines) */}
                  <polygon points={getRingPoints(10)} fill="none" stroke="#EAE4DB" strokeWidth="1" />
                  <polygon points={getRingPoints(7.5)} fill="none" stroke="#EAE4DB" strokeWidth="0.8" strokeDasharray="2,2" />
                  <polygon points={getRingPoints(5)} fill="none" stroke="#F0EAE1" strokeWidth="0.8" />
                  <polygon points={getRingPoints(2.5)} fill="none" stroke="#F5F0E8" strokeWidth="0.8" strokeDasharray="1,1" />

                  {/* Axis lines */}
                  {traitDefs.map((d) => {
                    const outer = getHexCoords(10, d.index);
                    return (
                      <line
                        key={d.key}
                        x1={cx}
                        y1={cy}
                        x2={outer.x}
                        y2={outer.y}
                        stroke="#EFEBE4"
                        strokeWidth="1.2"
                      />
                    );
                  })}

                  {/* Filled radar area */}
                  <polygon
                    points={pointsString}
                    fill="rgba(244, 63, 94, 0.15)"
                    stroke="#F43F5E"
                    strokeWidth="2"
                    className="transition-all duration-700"
                  />

                  {/* Trait Dots & Text Labels */}
                  {traitDefs.map((d) => {
                    const score = traits[d.key];
                    const pt = getHexCoords(score, d.index);
                    const textPt = getHexCoords(12.8, d.index); // Push labels slightly outwards

                    // Adjust label alignment helper
                    let textAnchor = "middle";
                    if (d.index === 1 || d.index === 2) textAnchor = "start";
                    if (d.index === 4 || d.index === 5) textAnchor = "end";

                    return (
                      <g key={d.key}>
                        {/* Dot on the data point */}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="3.5"
                          fill="#F43F5E"
                          className="transition-all duration-700"
                        />
                        {/* Label */}
                        <text
                          x={textPt.x}
                          y={textPt.y + 4}
                          textAnchor={textAnchor}
                          fill="#5D4B38"
                          fontSize="9"
                          fontWeight="bold"
                          className="font-sans"
                        >
                          {d.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          <div className="mt-2 text-center text-[11px] text-orange-400 font-medium">
            Hexagonal traits reflect progressive conversations & saves.
          </div>
        </div>

        {/* FORMATION FOLDERS (Colorful Pouch Row) */}
        <div className="max-w-md mx-auto space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1">
            <FolderHeart className="h-4 w-4" /> Formation Pouches (unlocked traits)
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => folder.unlocked && setSelectedFolder(folder)}
                className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition-all ${folder.color} ${
                  folder.unlocked ? "shadow-sm active:scale-95" : ""
                }`}
              >
                <span className="text-lg">{folder.icon}</span>
                <div className="min-w-0">
                  <h5 className="text-xs font-bold truncate leading-tight">
                    {folder.label}
                  </h5>
                  <p className="text-[10px] opacity-70 truncate mt-0.5">
                    {folder.tag}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM SECONDARY TOGGLE: Ideal ME / Matched FAMs */}
        <div className="max-w-md mx-auto bg-white rounded-3xl p-4 border border-orange-100/50 shadow-sm space-y-4">
          <div className="flex p-1 bg-orange-50/70 rounded-2xl">
            <button
              onClick={() => setSecondaryTab("Ideal ME")}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                secondaryTab === "Ideal ME"
                  ? "bg-white text-orange-950 shadow-sm"
                  : "text-orange-400 hover:text-orange-950"
              }`}
            >
              🎯 Ideal ME (Growth Nodes)
            </button>
            <button
              onClick={() => setSecondaryTab("Matched FAMs")}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                secondaryTab === "Matched FAMs"
                  ? "bg-white text-orange-950 shadow-sm"
                  : "text-orange-400 hover:text-orange-950"
              }`}
            >
              🌸 Matched FAMs (Resonance)
            </button>
          </div>

          {/* TAB 1: IDEAL ME */}
          {secondaryTab === "Ideal ME" ? (
            <div className="space-y-3">
              <div className="text-xs text-orange-400 leading-relaxed bg-amber-50/40 p-3 rounded-2xl border border-amber-100/30">
                🌱 <span className="font-bold">Aspirational Future Self:</span> Explore the garden board to ignite your aspiration nodes. This isn't a score, it's an encouraging road of expansion!
              </div>

              <div className="space-y-2.5">
                {aspirationNodes.map((node) => {
                  const isUnlocked = unlockedNodes.includes(node.id);
                  return (
                    <div
                      key={node.id}
                      className={`p-3 rounded-2xl border transition-all ${
                        isUnlocked
                          ? "bg-gradient-to-br from-[#FFFDF9] to-[#FFF9F0] border-amber-100"
                          : "bg-gray-50/60 border-gray-100 opacity-75"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="text-xs font-bold text-orange-950 flex items-center gap-1.5">
                            {isUnlocked ? "✨" : "🔒"} {node.title}
                          </h5>
                          <p className="text-[11px] text-orange-400 mt-0.5 leading-relaxed">
                            {node.desc}
                          </p>
                        </div>
                        {!isUnlocked ? (
                          <button
                            onClick={() => handleUnlockNode(node.id)}
                            className="text-[10px] font-bold bg-pink-100 hover:bg-pink-200 text-pink-700 px-2.5 py-1 rounded-full border border-pink-200 transition-all"
                          >
                            Activate
                          </button>
                        ) : (
                          <span className="text-[10px] text-amber-600 bg-amber-100 px-2 rounded-full font-mono font-semibold">
                            ACTIVE
                          </span>
                        )}
                      </div>

                      {isUnlocked && (
                        <div className="mt-2.5 pt-2 border-t border-orange-50 text-[11px] text-orange-950/60 italic leading-relaxed">
                          &ldquo;{node.encouragement}&rdquo;
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* TAB 2: MATCHED FAMS */
            <div className="space-y-4">
              <div className="text-xs text-orange-400 leading-relaxed bg-pink-50/40 p-3 rounded-2xl border border-pink-100/30">
                ✨ <span className="font-bold">Resonance Mirror:</span> People whose FAM gardens align with yours. Gentle resonance based on overlapping self-disclosures, rather than clinical score.
              </div>

              <div className="space-y-3">
                {INITIAL_MATCHES.map((match) => (
                  <div
                    key={match.id}
                    className="p-3 bg-[#FFFDFB] rounded-2xl border border-orange-100/50 flex flex-col space-y-3 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold"
                          style={{ backgroundColor: match.avatarColor }}
                        >
                          {match.username.substring(1, 3).toUpperCase()}
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-orange-950">
                            {match.username}
                          </h5>
                          <p className="text-[10px] text-pink-400 font-mono">
                            {match.famName}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-pink-50 text-pink-600 font-bold px-2 py-0.5 rounded-full font-mono">
                        Resonating
                      </span>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-1 pl-2 border-l border-pink-100">
                      {match.overlapHighlights.map((high, idx) => (
                        <p key={idx} className="text-[11px] text-orange-950/70 leading-relaxed flex items-center gap-1">
                          <span className="text-pink-400">✦</span>
                          {high}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FORMATION DETAIL MODAL BOX */}
      {selectedFolder && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-orange-100/50 shadow-xl space-y-4 animate-scaleUp">
            <div className="flex items-center gap-3 border-b border-orange-50 pb-3">
              <span className="text-2xl">{selectedFolder.icon}</span>
              <div>
                <h4 className="text-sm font-black text-orange-950">
                  Pouch: {selectedFolder.label}
                </h4>
                <p className="text-[11px] text-orange-400 uppercase tracking-wider font-mono">
                  unlocked trait record
                </p>
              </div>
            </div>

            <p className="text-xs text-orange-950/80 leading-relaxed">
              {selectedFolder.source}
            </p>

            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-orange-100/30 flex items-center gap-2.5 text-[11px] text-emerald-700 font-sans">
              <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
              <span>Verifiable data. This trait cannot be auto-decided without your permission.</span>
            </div>

            <button
              onClick={() => setSelectedFolder(null)}
              className="w-full py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-900 rounded-xl text-xs font-bold transition-colors"
            >
              Close Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
