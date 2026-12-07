
/*
Course: PED 379 — Web Programming
Project: Human Body Explorer
File: server.js
Purpose: Anatomy AI Backend
*/

require("dotenv").config();
const { rateLimit } = require("express-rate-limit");
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GROQ_API_KEY;
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

app.use(express.json({ limit: "16kb" }));
// Protect the AI endpoint from excessive requests
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    keyGenerator: () => "anatomy-ai",
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        error: "Too many requests. Please try again in a minute."
    }
});

app.use("/api/ask", aiLimiter);

// Check API configuration
if (!API_KEY) {
    console.error("GROQ_API_KEY is missing in .env");
    process.exit(1);
}

// Serve frontend files
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/styles.css", (req, res) => {
    res.sendFile(path.join(__dirname, "styles.css"));
});

app.get("/app.js", (req, res) => {
    res.sendFile(path.join(__dirname, "app.js"));
});

app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/js", express.static(path.join(__dirname, "js")));

// AI instructions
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

// AI API endpoint
app.post("/api/ask", async (req, res) => {

    const question = req.body?.question;

    // Input validation
    if (
        typeof question !== "string" ||
        !question.trim() ||
        question.length > 1000
    ) {
        return res.status(400).json({
            error: "Enter a valid question of up to 1000 characters."
        });
    }

    try {

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                },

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

                    temperature: 0.4,
                    max_completion_tokens: 1024
                }),

                signal: AbortSignal.timeout(30000)
            }
        );

        if (!response.ok) {
            console.error("Groq API status:", response.status);
            throw new Error("Groq API request failed.");
        }

        const data = await response.json();
        const answer = data.choices?.[0]?.message?.content;

        if (!answer || !answer.trim()) {
            throw new Error("No answer received.");
        }

        res.json({ answer });

    } catch (error) {

        console.error("AI request failed:", error.message);

        res.status(502).json({
            error: "Anatomy AI is temporarily unavailable. Please try again."
        });
    }
});

// Start local server
const HOST = process.env.HOST || "127.0.0.1";

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Anatomy AI is ready!");
});