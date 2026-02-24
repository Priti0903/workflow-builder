import express from "express";
import mongoose from "mongoose";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.get("/", async (req, res) => {
  const mongo = mongoose.connection.readyState === 1;
  let llm = false;

  try {
    const response = await axios.post(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    contents: [
      {
        parts: [{ text: "Health check" }]
      }
    ]
  }
);

    if (response.status === 200) {
      llm = true;
    }
  } catch (err) {
    console.error("LLM Error:", err.response?.data || err.message);
  }

  res.json({ backend: true, mongo, llm });
});

export default router;