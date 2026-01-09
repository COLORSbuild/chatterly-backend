import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 API KEY IS HERE (ENV VARIABLE)
const HF_TOKEN = process.env.HF_TOKEN;

// -------- TEXT CHAT (STRONG AI) --------
app.post("/chat", async (req, res) => {
  const { text } = req.body;

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ inputs: text })
      }
    );

    const data = await response.json();
    res.json({ reply: data[0]?.generated_text || "" });

  } catch (err) {
    res.status(500).json({ error: "AI failed" });
  }
});

// -------- IMAGE ANALYSIS --------
app.post("/image", async (req, res) => {
  const { image } = req.body;

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ inputs: image })
      }
    );

    const data = await response.json();
    res.json({ reply: data[0]?.generated_text || "" });

  } catch (err) {
    res.status(500).json({ error: "Image failed" });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("✅ CHATTERLY BACKEND RUNNING");
});
