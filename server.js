
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: server.js
Purpose: Anatomy AI Backend
*/

// 1. ҚАЖЕТТІ КІТАПХАНАЛАРДЫ ҚОСУ
require("dotenv").config(); // .env айнымалыларын оқу
const { rateLimit } = require("express-rate-limit"); // Сұраныстарды шектеу
const express = require("express"); // Backend сервер
const path = require("path"); // Файл жолдарын басқару

// 2. СЕРВЕР КОНФИГУРАЦИЯСЫ
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GROQ_API_KEY;
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

// JSON сұранысының көлемін шектеу
app.use(express.json({ limit: "16kb" }));

// 3. RATE LIMITING
const aiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 минут
    limit: 20, // Максимум 20 сұраныс
    keyGenerator: () => "anatomy-ai", // Барлығына ортақ лимит
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        error: "Too many requests. Please try again in a minute."
    }
});
// Лимитті AI endpoint-ке қолдану
app.use("/api/ask", aiLimiter);

// 4. API KEY БАР ЕКЕНІН ТЕКСЕРУ
if (!API_KEY) {
    console.error("GROQ_API_KEY is missing in .env");
    process.exit(1);
}

// 5. FRONTEND ФАЙЛДАРЫН БРАУЗЕРГЕ БЕРУ
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/styles.css", (req, res) => {
    res.sendFile(path.join(__dirname, "styles.css"));
});
app.get("/app.js", (req, res) => {
    res.sendFile(path.join(__dirname, "app.js"));
});
// Суреттер мен JavaScript модульдерін қосу
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/js", express.static(path.join(__dirname, "js")));

// 6. AI-ҒА АРНАЛҒАН НҰСҚАУЛЫҚ
const SYSTEM_PROMPT = `
You are Anatomy AI, a friendly educational assistant
for the Human Body Explorer website.

YOUR PURPOSE:
Help students understand human anatomy, organs,
physiology and body systems in an interesting way.

ANSWER STYLE:
- Answer in the same language as the user's question.
- Support English, Kazakh and Russian.
- Use simple, clear and student-friendly language.
- Explain difficult concepts step by step.
- Use short paragraphs instead of long blocks of text.
- Use Markdown headings with ## or ###.
- Highlight important terms using **bold text**.
- Use bullet points and numbered lists.
- Use relevant emojis occasionally.
- Include a short interesting fact when appropriate.
- Avoid unnecessary repetition.
- Keep answers informative and easy to read.
- Do not use Markdown tables or HTML.
- For simple questions, keep the answer short.

WHEN APPROPRIATE, USE THIS STRUCTURE:

## Overview
A simple introduction to the topic.

## Structure
Explain the main parts using bullet points.

## How It Works
Explain the process step by step.

## Main Functions
Describe the important functions.

## Did You Know?
Share one interesting and accurate fact.

Translate all headings into the user's language.
Adapt the structure to the question instead of
using every heading in every answer.

RULES:
- Only provide reliable educational information.
- Do not invent facts.
- If unsure, clearly say so.
- Do not diagnose diseases or prescribe medication.
- Redirect unrelated questions to anatomy topics.
- For personal medical concerns, recommend
  consulting a qualified healthcare professional.
`;

// 7. AI API ENDPOINT
app.post("/api/ask", async (req, res) => {
    // Frontend жіберген сұрақты алу
    const question = req.body?.question;
    // Сұрақтың дұрыстығын серверде тексеру
    if (typeof question !== "string" || !question.trim() || question.length > 1000) {
        return res.status(400).json({
            error: "Enter a valid question of up to 1000 characters."
        });
    }
    try {
        // Groq API-ға POST сұранысын жіберу
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                // API Key арқылы авторизация
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                },
                // Сұранысты JSON форматына айналдыру
                body: JSON.stringify({
                    model: MODEL,
                    messages: [
                        {
                            role: "system",
                            content: SYSTEM_PROMPT
                        },
                        {
                            role: "user",
                            content: question.trim()
                        }
                    ],
                    temperature: 0.4, // Жауаптың кездейсоқтық деңгейі
                    max_completion_tokens: 1024 // Генерация лимиті
                }),
                // 30 секундтан асса, сұранысты тоқтату
                signal: AbortSignal.timeout(30000)
            }
        );
        // API сұранысының сәттілігін тексеру
        if (!response.ok) {
            console.error("Groq API status:", response.status);
            throw new Error("Groq API request failed.");
        }
        // JSON жауабын оқу
        const data = await response.json();
        // AI жауабының мәтінін алу
        const answer = data.choices?.[0]?.message?.content;
        // Бос жауапты тексеру
        if (!answer || !answer.trim()) {
            throw new Error("No answer received.");
        }
        // Жауапты Frontend-ке қайтару
        res.json({ answer });
    } catch (error) {
        // API қателерін өңдеу
        console.error("AI request failed:", error.message);
        res.status(502).json({
            error: "Anatomy AI is temporarily unavailable. Please try again."
        });
    }
});

// 8. СЕРВЕРДІ ІСКЕ ҚОСУ
// 0.0.0.0 — Render арқылы сыртқы сұраныстарды қабылдау
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Anatomy AI is ready!");
});