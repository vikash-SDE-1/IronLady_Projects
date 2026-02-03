const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// OpenRouter client
const client = new OpenAI({
  apiKey: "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", // your OpenRouter key
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "http://localhost",
    "X-Title": "Iron Lady AI Backend"
  }
});

// ✅ MATCHES FRONTEND EXACTLY
app.post("/ask", async (req, res) => {
  try {
    const userInput = req.body.prompt;

    if (!userInput) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await client.chat.completions.create({
      model: "qwen/qwen-2.5-7b-instruct",
      messages: [
        {
          role: "system",
          content:
            "You are a professional course enrollment assistant for Iron Lady Company. Answer clearly and professionally about courses, leadership, and growth."
        },
        {
          role: "user",
          content: userInput
        }
      ]
    });

    res.json({
      answer: response.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
