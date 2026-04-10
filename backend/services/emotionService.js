const axios = require("axios");


const HF_API_URL =
  "https://router.huggingface.co/hf-inference/models/j-hartmann/emotion-english-distilroberta-base";


// console.log("HuggingFace API Key:", process.env.HUGGINGFACE_API_KEY );

/**
 * Detects emotion from text using HuggingFace's distilroberta model.
 * Returns top emotion + full scores map.
 * Falls back to rule-based detection if API unavailable.
 */
const detectEmotion = async (text) => {
  if (process.env.HUGGINGFACE_API_KEY) {
    try {

      console.log("Calling HuggingFace API for emotion detection");
      const { data } = await axios.post(
        HF_API_URL,
        { inputs: text },
        {
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,

          },
          timeout: 10000,
        }
      );

   
      const results = data[0];
      const sorted = results.sort((a, b) => b.score - a.score);
      const topEmotion = normalizeLabel(sorted[0].label);
      const allEmotions = {};
      sorted.forEach((r) => {
        allEmotions[normalizeLabel(r.label)] = parseFloat(r.score.toFixed(4));
      });

      return {
        emotion: topEmotion,
        score: sorted[0].score,
        allEmotions,
        source: "model",
      };
    } catch (err) {
      console.warn("HuggingFace API unavailable, using fallback:", err.message);
    }
  }

  // Rule-based fallback
  return fallbackDetection(text);
};

// Normalize HuggingFace label variants to our keys
const normalizeLabel = (label) => {
  const map = {
    LABEL_0: "anger",
    LABEL_1: "disgust",
    LABEL_2: "fear",
    LABEL_3: "joy",
    LABEL_4: "neutral",
    LABEL_5: "sadness",
    LABEL_6: "surprise",
    anger: "anger",
    disgust: "disgust",
    fear: "fear",
    joy: "joy",
    neutral: "neutral",
    sadness: "sadness",
    surprise: "surprise",
    sad: "sadness",
    happy: "joy",
  };
  return map[label.toLowerCase()] || "neutral";
};

// Simple keyword-based fallback when no API key is set
const fallbackDetection = (text) => {
  const lower = text.toLowerCase();
  const keywords = {
    joy: ["happy", "joy", "excited", "great", "amazing", "wonderful", "love", "fantastic", "celebrate"],
    sadness: ["sad", "depressed", "crying", "upset", "miserable", "heartbroken", "lonely", "grief"],
    anger: ["angry", "furious", "rage", "hate", "mad", "annoyed", "frustrated", "enraged"],
    fear: ["scared", "afraid", "terrified", "anxious", "nervous", "worried", "panic", "dread"],
    surprise: ["surprised", "shocked", "unexpected", "wow", "unbelievable", "astonished"],
    disgust: ["disgusted", "gross", "awful", "horrible", "nasty", "repulsed"],
  };

  const scores = {};
  for (const [emotion, words] of Object.entries(keywords)) {
    scores[emotion] = words.filter((w) => lower.includes(w)).length;
  }

  const topEmotion = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  const detected = topEmotion[1] > 0 ? topEmotion[0] : "neutral";

  const allEmotions = { joy: 0.1, sadness: 0.1, anger: 0.1, fear: 0.1, surprise: 0.1, disgust: 0.1, neutral: 0.4 };
  allEmotions[detected] = 0.8;

  return { emotion: detected, score: 0.8, allEmotions, source: "fallback" };
};

module.exports = { detectEmotion };
