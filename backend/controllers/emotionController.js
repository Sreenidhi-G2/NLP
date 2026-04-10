const { detectEmotion } = require("../services/emotionService");
const EMOTION_FEATURES = require("../config/emotionConfig");

/**
 * POST /api/emotion/detect
 * Body: { text: string }
 * Returns: detected emotion, score, and emotion metadata
 */
const detectEmotionFromText = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string" || text.trim().length < 2) {
      return res.status(400).json({ error: "Please provide valid text (min 2 characters)." });
    }

    if (text.trim().length > 1000) {
      return res.status(400).json({ error: "Text too long. Maximum 1000 characters." });
    }

    const result = await detectEmotion(text.trim());
    const config = EMOTION_FEATURES[result.emotion];

    res.json({
      success: true,
      text: text.trim(),
      emotion: result.emotion,
      score: result.score,
      allEmotions: result.allEmotions,
      source: result.source,
      meta: {
        label: config.label,
        color: config.color,
        emoji: config.emoji,
        description: config.description,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { detectEmotionFromText };
