import React from "react";
import { motion } from "motion/react";

export type MascotExpression =
  | "happy"
  | "talking"
  | "thinking"
  | "wave"
  | "curator"
  | "sleeping"
  | "dormant";

interface MascotFamProps {
  expression?: MascotExpression;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function MascotFam({
  expression = "happy",
  size = "md",
  className = ""
}: MascotFamProps) {
  // Dimensions
  const dims = {
    sm: "w-16 h-16",
    md: "w-28 h-28",
    lg: "w-40 h-40",
    xl: "w-52 h-52"
  }[size];

  // Colors based on expression (pastel pinks, lavenders, cozy shades)
  const blobColor = expression === "dormant"
    ? "#D2CBD9" // Soft dormant grey-lavender
    : expression === "sleeping"
    ? "#F7D6E0" // Soft sleepy pink
    : expression === "curator"
    ? "#E5C2D1" // Antique dusty rose
    : expression === "thinking"
    ? "#E2CDFC" // Dreamy lavender-blue
    : "#FFAEC9"; // Bubblegum pink (default FAM)

  const cheekColor = expression === "dormant" ? "#B0A8B7" : "#FF799F";

  // Base float/breathing animation for the blob
  const getAnimationProps = () => {
    if (expression === "sleeping") {
      return {
        animate: {
          scale: [1, 1.03, 1],
          y: [0, 4, 0],
          rotate: [-1, 1, -1]
        },
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      };
    }
    if (expression === "talking") {
      return {
        animate: {
          scale: [1, 1.02, 0.98, 1.02, 1],
          y: [0, -2, 2, -2, 0]
        },
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }
      };
    }
    if (expression === "thinking") {
      return {
        animate: {
          y: [0, -5, 0],
          rotate: [0, -3, 3, 0]
        },
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }
      };
    }
    if (expression === "wave") {
      return {
        animate: {
          scale: [1, 1.05, 1],
          y: [0, -10, 0]
        },
        transition: {
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut"
        }
      };
    }
    // Default happy/curator float
    return {
      animate: {
        y: [0, -6, 0],
        scale: [1, 1.02, 1]
      },
      transition: {
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    };
  };

  return (
    <div className={`relative flex items-center justify-center select-none ${dims} ${className}`}>
      {/* Background glow shadow */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-40 transition-all duration-700"
        style={{
          backgroundColor: blobColor,
          transform: expression === "sleeping" ? "scale(0.8)" : "scale(1)"
        }}
      />

      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full relative z-10 drop-shadow-md"
        {...getAnimationProps()}
      >
        {/* Blob Body Path */}
        <path
          d="M 60,15 
             C 85,13 105,32 103,58 
             C 101,84 83,103 60,105 
             C 37,107 17,86 17,60 
             C 17,34 35,17 60,15 Z"
          fill={blobColor}
          className="transition-colors duration-700"
        />

        {/* Small mascot texture accents (subtle highlight on top-left) */}
        {expression !== "dormant" && (
          <path
            d="M 40,25 C 50,22 62,25 65,28 C 65,30 40,30 40,25 Z"
            fill="rgba(255, 255, 255, 0.45)"
          />
        )}

        {/* Eyes Group */}
        <g className="transition-all duration-300">
          {expression === "sleeping" ? (
            <>
              {/* Sleeping/Closed Eyes (arcs) */}
              <path
                d="M 40,58 Q 45,63 50,58"
                stroke="#6B596E"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 70,58 Q 75,63 80,58"
                stroke="#6B596E"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </>
          ) : expression === "thinking" ? (
            <>
              {/* Thinking Eyes (one looking slightly up, one squeezed) */}
              <ellipse cx="44" cy="54" rx="4.5" ry="5.5" fill="#4B3B4F" />
              <path
                d="M 68,54 Q 74,51 80,56"
                stroke="#4B3B4F"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </>
          ) : expression === "dormant" ? (
            <>
              {/* Neutral dot eyes */}
              <circle cx="43" cy="56" r="3.5" fill="#6B6270" />
              <circle cx="77" cy="56" r="3.5" fill="#6B6270" />
            </>
          ) : (
            <>
              {/* Wide Happy Sparkle Eyes */}
              <g>
                <circle cx="43" cy="55" r="5" fill="#3D2D40" />
                <circle cx="41.5" cy="53.5" r="1.5" fill="white" />
              </g>
              <g>
                <circle cx="77" cy="55" r="5" fill="#3D2D40" />
                <circle cx="75.5" cy="53.5" r="1.5" fill="white" />
              </g>
            </>
          )}
        </g>

        {/* Blush Cheeks */}
        {expression !== "dormant" && (
          <g className="opacity-70">
            <circle cx="33" cy="63" r="5" fill={cheekColor} />
            <circle cx="87" cy="63" r="5" fill={cheekColor} />
          </g>
        )}

        {/* Mouth Group */}
        <g className="transition-all duration-300">
          {expression === "sleeping" ? (
            /* Tiny relaxed line mouth */
            <path
              d="M 57,68 Q 60,70 63,68"
              stroke="#6B596E"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          ) : expression === "talking" ? (
            /* Round O shaped mouth for speech */
            <ellipse cx="60" cy="68" rx="4" ry="6.5" fill="#422238" />
          ) : expression === "thinking" ? (
            /* Slight wavy line mouth */
            <path
              d="M 55,67 Q 60,63 65,67"
              stroke="#4B3B4F"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          ) : expression === "dormant" ? (
            /* Tiny subtle straight line */
            <line x1="56" y1="68" x2="64" y2="68" stroke="#6B6270" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            /* Cute cozy smile */
            <path
              d="M 54,64 Q 60,72 66,64"
              stroke="#3D2D40"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>

        {/* Waving Arm (only on "wave" expression) */}
        {expression === "wave" && (
          <motion.path
            d="M 18,65 Q -4,55 5,42"
            stroke={blobColor}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            animate={{ rotate: [-10, 15, -10] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "18px 65px" }}
          />
        )}
      </motion.svg>

      {/* Sleeping Zzz overlays */}
      {expression === "sleeping" && (
        <div className="absolute top-0 right-0 z-20 flex flex-col space-y-1 pointer-events-none">
          <motion.span
            className="text-xs font-mono text-indigo-400 font-bold"
            animate={{ opacity: [0, 1, 0], y: [10, -10], x: [0, 5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          >
            Z
          </motion.span>
          <motion.span
            className="text-sm font-mono text-pink-400 font-bold"
            animate={{ opacity: [0, 1, 0], y: [10, -10], x: [0, -5] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
          >
            z
          </motion.span>
          <motion.span
            className="text-base font-mono text-purple-400 font-bold animate-pulse"
            animate={{ opacity: [0, 1, 0], y: [10, -15], x: [0, 8] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.4 }}
          >
            z
          </motion.span>
        </div>
      )}
    </div>
  );
}
