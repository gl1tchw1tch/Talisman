import express, { type ErrorRequestHandler, type RequestHandler } from "express";
import { createHash, timingSafeEqual } from "node:crypto";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import http from "http";

dotenv.config();

const app = express();
const production = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "127.0.0.1";
const username = process.env.GRIMOIRE_USERNAME;
const password = process.env.GRIMOIRE_PASSWORD;

if (production && (!username || username.includes(":") || !password || password.length < 24)) {
  throw new Error("Production requires GRIMOIRE_USERNAME and a GRIMOIRE_PASSWORD of at least 24 characters.");
}

const digest = (value: string) => createHash("sha256").update(value).digest();
const credentials = username && !username.includes(":") && password && password.length >= 24
  ? digest(Buffer.from(`${username}:${password}`, "utf8").toString("base64"))
  : undefined;

const authenticate: RequestHandler = (req, res, next) => {
  res.set("Cache-Control", "no-store");
  const header = req.get("authorization");
  if (credentials && header && /^Basic /i.test(header) &&
      timingSafeEqual(digest(header.slice(6)), credentials)) {
    return next();
  }

  res.set("WWW-Authenticate", 'Basic realm="Living Crossroads", charset="UTF-8"');
  res.status(401).json({ error: "Authentication required." });
};

app.disable("x-powered-by");
if (production) app.use(authenticate);
else app.use("/api", authenticate);

// This standalone server has one authenticated operator and one process.
const requestTimes: number[] = [];
const requestWindowMs = 60_000;
const requestsPerWindow = 10;
let activeProviderCalls = 0;

const limitRequests: RequestHandler = (req, res, next) => {
  const now = performance.now();
  while (requestTimes.length && now - requestTimes[0] >= requestWindowMs) {
    requestTimes.shift();
  }
  if (requestTimes.length >= requestsPerWindow) {
    res.set("Retry-After", String(Math.ceil((requestWindowMs - (now - requestTimes[0])) / 1000)));
    return res.status(429).json({ error: "Too many requests. Try again later." });
  }
  requestTimes.push(now);
  next();
};

const requireJson: RequestHandler = (req, res, next) => {
  const site = req.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return res.status(403).json({ error: "Same-origin requests are required." });
  }
  if (!req.is("application/json")) {
    return res.status(415).json({ error: "Send an application/json body." });
  }
  next();
};

const parseJson = express.json({ limit: "64kb", inflate: false });
const parseError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status === 413) return res.status(413).json({ error: "Request body is too large." });
  if (error.status === 415) return res.status(415).json({ error: "Unsupported request encoding." });
  return res.status(400).json({ error: "Invalid JSON request body." });
};

function validText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.length <= max && value.trim().length > 0;
}

function aiUnavailable(res: express.Response) {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({ error: "This AI feature is not configured." });
    return true;
  }
  if (activeProviderCalls >= 2) {
    res.set("Retry-After", "5");
    res.status(429).json({ error: "AI service is busy. Try again shortly." });
    return true;
  }
  return false;
}

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 30_000,
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

app.post("/api/tts", requireJson, limitRequests, parseJson, async (req, res) => {
  const { text, voiceName = "Charon", style = "Solemn, resonant, authoritative ritual invocation" } = req.body ?? {};
  if (!validText(text, 8_000) || !validText(style, 256) ||
      !validText(voiceName, 32) || !/^[A-Za-z]+$/.test(voiceName)) {
    return res.status(400).json({ error: "Send valid text, voice name, and style within the allowed lengths." });
  }

  const model = process.env.GEMINI_TTS_MODEL;
  if (!model) return res.status(503).json({ error: "This AI feature is not configured." });
  if (aiUnavailable(res)) return;

  activeProviderCalls++;
  try {
    const ai = getGenAIClient();
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Read the supplied passage aloud in this style: ${style}\n\nPassage:\n${text}`,
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName,
            },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("Missing provider audio.");
    }

    return res.json({
      audioBase64: base64Audio,
      mimeType: "audio/wav",
    });
  } catch {
    console.error("TTS provider request failed.");
    return res.status(502).json({ error: "Speech generation is temporarily unavailable." });
  } finally {
    activeProviderCalls--;
  }
});

app.post("/api/analyze-intent", requireJson, limitRequests, parseJson, async (req, res) => {
  const { statement } = req.body ?? {};
  if (!validText(statement, 4_000)) {
    return res.status(400).json({ error: "Send a statement of intent of 1 to 4,000 characters." });
  }

  const model = process.env.GEMINI_INTENT_MODEL;
  if (!model) return res.status(503).json({ error: "This AI feature is not configured." });
  if (aiUnavailable(res)) return;

  activeProviderCalls++;
  try {
    const ai = getGenAIClient();
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze this talismanic Statement of Intent for the Living Crossroads Grimoire (fixed natal chart: Sun Gemini 20°38' conj Capella, Moon Sagittarius 24°07' conj Uranus, Mercury Cancer 13°45' & Mars Cancer 14°15' conj Sirius, Venus Gemini 1°06', Jupiter Aries 22°53', Saturn Sagittarius 17°39'R, Ascendant Capricorn 19°50', North Node Aries 8°48'):

User Statement: "${statement}"

Map this strictly to one of the 9 canonical Grimoire Intent Archetypes:
- "Road Opening" (Mercury / Octagon / Esu Ogo / 1/4 MILON)
- "Protection" (Saturn / Hexagram / Esu / Obatala / 14/1 ANEMO)
- "Wealth" (Jupiter / Square / Obatala / Aje / 12/6 ASAMIM)
- "War / Attack" (Mars / Triangle / Ogun / 12/4 MILCHAMAH)
- "Love" (Venus / Pentagon / Oshun / 19/13 BETHULAH)
- "Knowledge" (Mercury / Octagon / Orunmila / Esu Ogo / 11/1 MIBAHOC)
- "Binding" (Saturn / Hexagram / Esu / Oya / SATOR)
- "Healing" (Sun / Circle / Obatala / Osanyin / 18/1 TSARAAH)
- "Destruction" (Mars / Triangle / Ogun / Oya / 20/6 EBIHAH)

And select one of the 4 Aesthetic Modes:
- "OCCULT MINIMALISM"
- "SURREAL MYSTICISM"
- "SOFT ASTRAL"
- "INFERNAL BAROQUE"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            archetypeKey: {
              type: Type.STRING,
              description: "One of: Road Opening, Protection, Wealth, War / Attack, Love, Knowledge, Binding, Healing, Destruction",
            },
            primaryObjective: {
              type: Type.STRING,
              description: "Concise, measurable 1-sentence primary objective",
            },
            secondaryObjectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2 to 3 secondary operative objectives",
            },
            operativeKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "4 to 6 key operative words extracted from the intent",
            },
            planetaryNature: {
              type: Type.STRING,
              description: "One of: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon",
            },
            desirableElectionMode: {
              type: Type.STRING,
              description: "ENHANCE for constructive/benefic intentions, OBSTRUCT for binding/banishing/martial/severing intentions",
            },
            orishaCorrespondences: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Applicable Orisha correspondences from Grimoire canon (e.g., Esu Ogo, Ogun, Obatala, Oshun, Oya)",
            },
            geometricForm: {
              type: Type.STRING,
              description: "Documented geometric form (Triangle, Square, Pentagon, Hexagram, Octagon, Circle, Crescent)",
            },
            ritualFunction: {
              type: Type.STRING,
              description: "Specific ritual mechanism and operative function",
            },
            recommendedAesthetic: {
              type: Type.STRING,
              description: "One of: OCCULT MINIMALISM, SURREAL MYSTICISM, SOFT ASTRAL, INFERNAL BAROQUE",
            },
            aestheticJustification: {
              type: Type.STRING,
              description: "Explanation of the aesthetic mode anchored to the fixed natal chart placements",
            },
          },
          required: [
            "archetypeKey",
            "primaryObjective",
            "secondaryObjectives",
            "operativeKeywords",
            "planetaryNature",
            "desirableElectionMode",
            "orishaCorrespondences",
            "geometricForm",
            "ritualFunction",
            "recommendedAesthetic",
            "aestheticJustification",
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    return res.json(parsed);
  } catch {
    console.error("Intent analysis provider request failed.");
    return res.status(502).json({ error: "Intent analysis is temporarily unavailable." });
  } finally {
    activeProviderCalls--;
  }
});

app.use("/api", parseError);
app.use("/api", (_req, res) => res.status(404).json({ error: "Route not found." }));

async function startServer() {
  const httpServer = http.createServer(app);

  if (!production) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(port, host, () => {
    const address = httpServer.address();
    if (address && typeof address !== "string") {
      console.log(`Living Crossroads Grimoire server listening on ${host}:${address.port}`);
    }
  });
}

startServer();
