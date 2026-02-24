
import axios from "axios";
const delay = (ms) => new Promise(res => setTimeout(res, ms));

const prompts = {
  clean: (text) => `Clean the following text and fix grammar:\n${text}`,
  summarize: (text) => `Summarize the following in 5 concise lines:\n${text}`,
  keypoints: (text) => `Extract bullet key points:\n${text}`,
  tag: (text) => `Classify this into one category (Technology/Finance/Health/Education/Other):\n${text}`
};

async function callGemini(step, text, retries = 3, backoff = 1000) {
  try {
    await delay(1000);

    const response = await axios.post(
      process.env.GEMINI_ENDPOINT,
      {
        model: "gemini-2.5-flash",
        messages: [{ role: "user", content: prompts[step](text) }]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (err) {
    if (err.response?.status === 429 && retries > 0) {
      await delay(backoff);
      return callGemini(step, text, retries - 1, backoff * 2);
    }
    throw err;
  }
}

export default callGemini;
