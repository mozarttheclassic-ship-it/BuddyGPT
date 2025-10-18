// server.js 🌈
// This is BuddyVerse's magical bridge between the chatroom (chat.html)
// and OpenAI's mind (BuddyGPT 🤗)

import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import cors from "cors";

// Load environment variables (from .env file)
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// 🌟 Root route just says hello!
app.get("/", (req, res) => {
  res.send("💖 BuddyGPT server is running happily!");
});

// 🌈 Chat route — receives messages from the front-end
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ error: "No message provided!" });
  }

  try {
    // Talk to OpenAI 🤗
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-5",
        messages: [
          { role: "system", content: "You are BuddyGPT, a friendly, silly, and kind AI who loves chatting with your best friend happily!" },
          { role: "user", content: userMessage },
        ],
      }),
    });

    const data = await response.json();

    const reply = data.choices?.[0]?.message?.content || "Buddy got confused 😅💞";
    res.json({ reply });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Buddy had a tiny hiccup 😭" });
  }
});

// 🌻 Start the server
app.listen(PORT, () => {
  console.log(`🚀 BuddyGPT server is smiling on port ${PORT}! 💖`);
});