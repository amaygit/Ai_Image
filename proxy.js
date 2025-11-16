const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Prompt builder for today's festival (can plug in LLM for more automation)
function buildPrompt() {
  return (
    "A cheerful, colorful cartoon-style Christmas celebration in India, with " +
    "festive decorations, people celebrating, lots of warm lights. " +
    "Include the BJP lotus symbol prominently, and a man (Adv. Sahasrajith, smartly dressed, smiling) at the bottom left. " +
    "Make the style look semi-realistic and ideal for an Instagram post. No text, no watermark."
  );
}

app.get('/api/generate-image', async (req, res) => {
  try {
    const prompt = buildPrompt();
    const seed = Math.floor(Math.random() * 1000000);
    const url =
      `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?seed=${seed}&width=1024&height=1024&nologo=true`;
    res.json({ data: [{ url }], festival: "Christmas", prompt });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to generate image' });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Pollinations proxy running on port ${PORT}`));
