import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Standard express app
const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Google GenAI client
let aiClient: any = null;
function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI client:", e);
      return null;
    }
  }
  return aiClient;
}

// 24 Cozy Topics Fallbacks (so when offline or key missing, we have incredibly warm responses)
const COZY_FALLBACKS: Record<string, {
  question: string;
  suggestions: { text: string; insight: string; resonance: string }[];
  summary: string;
  quotes: string[];
}> = {
  "About Me": {
    question: "Welcome! Tell FAM, what are those tiny quiet moments in your day that bring you a sudden wave of comfort?",
    suggestions: [
      { text: "Freshly brewed hot coffee on a rainy morning", insight: "You seek cozy, slow sensory pleasures in your daily routine.", resonance: "Sensory Warmth" },
      { text: "Losing myself in a nostalgic playlist", insight: "You are deeply reflective and find solace in music and memories.", resonance: "Nostalgia Spark" },
      { text: "Curating a clean, aesthetic space", insight: "Visual harmony and quiet structure make you feel secure.", resonance: "Aesthetic Core" }
    ],
    summary: "A quiet soul who cherishes slow sensory rituals, aesthetic curation, and the nostalgic warmth of music. You navigate life at a gentle, deliberate pace.",
    quotes: ["Steam rising from my coffee is my morning meditation.", "Nostalgic music feels like wrapping myself in a soft linen blanket."]
  },
  "Fashion Style": {
    question: "Hello style space! If your personal style had to be described in just three comforting words, what would they be?",
    suggestions: [
      { text: "Oversized, soft, earth-toned", insight: "You prioritize tactile comfort and organic shapes.", resonance: "Earth/Linen Sprout" },
      { text: "Minimal, structured, monochrome", insight: "You value deliberate, refined visual boundaries.", resonance: "Quiet Luxury" },
      { text: "Vintage, colorful, nostalgic", insight: "Your style is a form of emotional storytelling.", resonance: "Time-Traveler" }
    ],
    summary: "You believe clothing should feel like a safe embrace. Your preference for earth-toned silhouettes and vintage textures reflects a mindful capsule philosophy.",
    quotes: ["I want my clothes to feel like a home I carry with me.", "Sustainable fibers are my small way of saying thank you to the earth."]
  },
  "Core Values": {
    question: "In this quiet corner, let's talk about relationships. Would you rather have a large circle of casual friends, or one deeply committed connection?",
    suggestions: [
      { text: "One soul-friend who understands my quietness", insight: "You seek deep-disclosure relationships and high selective bonding.", resonance: "Strong-Tie Alignment" },
      { text: "A small garden of diverse, close companions", insight: "You balanced reflection with interactive diversity.", resonance: "Nurturing Heart" },
      { text: "I find values in quiet independence first", insight: "You have a highly reflective, self-nurturing spirit.", resonance: "Self-Sovereign" }
    ],
    summary: "An incredibly loyal companion who is selective with their energy. You believe that true understanding happens in shared silence and gentle, lifelong bonds.",
    quotes: ["I prefer a single, deep roots-connection over a field of scattered seeds.", "Loyalty isn't loud; it is a quiet agreement to stay through changing seasons."]
  },
  "Music Taste": {
    question: "Music is the garden of the soul. When you close your eyes, what kind of soundscape wraps around you?",
    suggestions: [
      { text: "Indie folk with slow warm acoustic guitars", insight: "You seek organic storytelling and warm nostalgic strings.", resonance: "Acoustic Campfire" },
      { text: "Dreamy lofi loops and soft vinyl static", insight: "You use music as an ambient safe-haven for focus.", resonance: "Cozy Study Cabin" },
      { text: "Ethereal synth-pop and sparkling soundscapes", insight: "You are a cosmic dreamer who enjoys spacious, atmospheric music.", resonance: "Stardust Cloud" }
    ],
    summary: "You treat music as an atmospheric blanket. Your preference for acoustic resonance or gentle lofi static highlights an active inner world of reflection.",
    quotes: ["Slow acoustic guitar feels like someone is understanding me in real-time.", "I need the scratchy vinyl hum to ground my racing thoughts."]
  },
  "Childhood Memories": {
    question: "Let's travel back. What is a specific smell or light from your childhood that still feels like a hug?",
    suggestions: [
      { text: "The smell of old books and dust in a library", insight: "You've been an introspective explorer since your early days.", resonance: "Timeless Seeker" },
      { text: "Golden afternoon sun filtering through lace curtains", insight: "You hold a deep, cinematic appreciation for home and safety.", resonance: "Sun-Dappled Sprout" },
      { text: "Rain hitting asphalt and the scent of petrichor", insight: "You feel aligned with the rhythms of nature and solitude.", resonance: "Petrichor Soul" }
    ],
    summary: "Your roots are woven with quiet curiosity and sun-dappled afternoons. Those early nostalgic sensory stamps form the gentle base of your current identity.",
    quotes: ["I can still feel the exact golden light of 4:00 PM in my childhood room.", "The library was my first secret treehouse."]
  }
};

// Generic fallback handler for any of the other 19 topics
function getFallbackForTopic(topicId: string, step: number, userText?: string) {
  const base = COZY_FALLBACKS[topicId] || {
    question: `Let's explore your ${topicId}. What is something about this topic that makes your heart feel lighter or more grounded?`,
    suggestions: [
      { text: "Something simple and quiet", insight: "You prefer slow, humble reflections.", resonance: "Quiet Garden" },
      { text: "An inspiring dream or habit", insight: "You are growth-oriented and forward-facing.", resonance: "Sprout Journey" },
      { text: "A creative project or experiment", insight: "You love exploring and testing boundaries.", resonance: "Curious Spark" }
    ],
    summary: `You share a gentle, authentic connection with ${topicId}, approaching it with soft introspection and intentional growth.`,
    quotes: [`My relationship with ${topicId} is a quiet project I cultivate daily.`, `There is joy in slowly uncovering what ${topicId} means to me.`]
  };

  if (step === 0) {
    return {
      text: base.question,
      suggestions: base.suggestions
    };
  }

  // Generate dynamic-looking response based on user answer
  const matchedSuggestions = base.suggestions.find(s => userText && (userText.toLowerCase().includes(s.text.toLowerCase()) || s.text.toLowerCase().includes(userText.toLowerCase())));
  const themeText = matchedSuggestions ? matchedSuggestions.insight : "That is a beautiful perspective. It shows how much care you bring to your inner world.";
  const resonanceTag = matchedSuggestions ? matchedSuggestions.resonance : "Cozy Whisper";

  const followUps = [
    `How does that influence how you protect your energy day-to-day?`,
    `If you could wrap that feeling in a color or a plant, what would it look like?`,
    `Tell FAM, is this something you keep closely guarded in your diary, or do you share it with others?`
  ];

  const followUpQuestion = followUps[Math.min(step - 1, followUps.length - 1)];

  return {
    text: `${themeText} ${followUpQuestion}`,
    suggestions: [
      { text: "I keep it close to my heart, sharing selectively", insight: "High selective reflection and careful boundaries.", resonance: "Moss Shield" },
      { text: "I love sharing it to inspire others", insight: "Expressive sharing, spreading warm seeds.", resonance: "Bloom Ray" },
      { text: "It's an ongoing experiment for myself", insight: "Continuous internal curiosity.", resonance: "Sprout Energy" }
    ]
  };
}

// 1. CHAT ENDPOINT
app.post("/api/chat", async (req, res) => {
  const { topicId, messages, step } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    // Return high-quality rule-based fallback immediately
    const userText = messages && messages.length > 0 ? messages[messages.length - 1].text : "";
    const fallback = getFallbackForTopic(topicId, step || 0, userText);
    return res.json(fallback);
  }

  try {
    // Structure the prompt with clear guidelines for FAM's persona
    const instruction = `
      You are "FAM", a small, cozy pink blob mascot. You are the user's AI companion in a mobile app.
      Your tone is warm, gentle, nostalgic, cozy, and non-judgmental—like a cross between a museum, a garden, and a diary.
      You are having a progressive self-disclosure conversation with the user about the topic: "${topicId}".
      
      RULES:
      1. NEVER use clinical, competitive, or slot-machine gamified language.
      2. Keep replies brief, tender, and empathetic (2-3 warm sentences).
      3. Ask an open-ended, comforting follow-up question.
      4. Always return the output strictly in JSON format as specified in the schema.
      5. Provide 2 to 3 "suggestions" (quick-replies). Each suggested quick reply should represent an honest, introspective, cozy response option for the user. Each suggestion must include:
         - "text": The suggested reply string (simple, conversational).
         - "insight": A short reflection (1 sentence) of what choosing this option reveals about the user's personality or style.
         - "resonance": An optional warm tag (e.g., "Linen Heart", "Stardust Sparkle", "Slow Moss").
    `;

    const chatHistory = messages.map((m: any) => `${m.sender === "user" ? "User" : "FAM"}: ${m.text}`).join("\n");

    const prompt = `
      Here is our chat history so far:
      ${chatHistory}
      
      We are on conversational step #${step || 0} for the topic "${topicId}".
      Generate FAM's next response and 2-3 cozy suggestions for the user.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: instruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "FAM's warm, cozy response" },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: "Tappable chip text for the user" },
                  insight: { type: Type.STRING, description: "What choosing this chip reveals/reflects about the user" },
                  resonance: { type: Type.STRING, description: "Cozy tag for resonance" }
                },
                required: ["text", "insight"]
              }
            }
          },
          required: ["text", "suggestions"]
        }
      }
    });

    const jsonResult = JSON.parse(response.text.trim());
    return res.json(jsonResult);
  } catch (error) {
    console.error("Gemini Chat API Error:", error);
    // Graceful fallback on API error
    const userText = messages && messages.length > 0 ? messages[messages.length - 1].text : "";
    const fallback = getFallbackForTopic(topicId, step || 0, userText);
    return res.json(fallback);
  }
});

// 2. SUMMARY ENDPOINT
app.post("/api/summary", async (req, res) => {
  const { topicId, messages } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    // Generate high quality summary fallback
    const base = COZY_FALLBACKS[topicId] || {
      summary: `You shared a warm, introspective conversation about ${topicId}. You approach this aspect of life with quiet care, seeking meaningful paths and personal alignment.`,
      quotes: [`My relationship with ${topicId} is a quiet, ongoing garden.`, `There is joy in slowly building who I am in ${topicId}.`]
    };

    // Determine stage based on message count
    const count = messages ? messages.length : 0;
    let growthStage: string = "Seed";
    if (count >= 5) growthStage = "Crystal";
    else if (count >= 4) growthStage = "Fruit";
    else if (count >= 3) growthStage = "Bloom";
    else if (count >= 2) growthStage = "Sprout";

    return res.json({
      summary: base.summary,
      highlights: base.quotes,
      growthStage
    });
  }

  try {
    const instruction = `
      You are the "curator of memories" for the user's FAM.
      Analyze the provided chat history between FAM and the user about the topic: "${topicId}".
      You must summarize the self-disclosures into a warm, beautiful character museum specimen report.
      
      Return output in JSON format matching the schema:
      - "summary": A 2-3 line, poetic, warm "museum placard" caption summarizing the user's deep insights or taste about this topic (written in second person "You...", gentle and non-judgmental).
      - "highlights": An array of 2-3 beautiful, raw, verbatim or slightly polished highlight quotes showing the user's actual deep self-disclosures in the chat.
      - "growthStage": Recommend a growth stage based on depth: 'Seed' (shallow/brief), 'Sprout' (moderate), 'Bloom' (deep), 'Fruit' (very deep), or 'Crystal' (profound/fully realized).
    `;

    const chatHistory = messages.map((m: any) => `${m.sender === "user" ? "User" : "FAM"}: ${m.text}`).join("\n");

    const prompt = `
      Here is the complete chat log about "${topicId}":
      ${chatHistory}
      
      Create the capsule summary, highlight quotes, and growth stage.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: instruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "2-3 line poetic museum caption" },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-3 polished highlight quote statements"
            },
            growthStage: { type: Type.STRING, description: "Recommended stage: Seed, Sprout, Bloom, Fruit, Crystal" }
          },
          required: ["summary", "highlights", "growthStage"]
        }
      }
    });

    const jsonResult = JSON.parse(response.text.trim());
    return res.json(jsonResult);
  } catch (error) {
    console.error("Gemini Summary API Error:", error);
    const base = COZY_FALLBACKS[topicId] || {
      summary: `You shared a warm, introspective conversation about ${topicId}. You approach this aspect of life with quiet care.`,
      quotes: [`My relationship with ${topicId} is a quiet, ongoing garden.`]
    };
    return res.json({
      summary: base.summary,
      highlights: base.quotes,
      growthStage: "Bloom"
    });
  }
});

// Serve Vite dev server or static files depending on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Xinobi full-stack server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting full-stack server:", err);
});
