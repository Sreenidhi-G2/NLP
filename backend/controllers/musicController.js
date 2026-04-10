const { detectEmotion } = require("../services/emotionService");
const { getRecommendations } = require("../services/spotifyService");
const History = require("../models/History");
const EMOTION_FEATURES = require("../config/emotionConfig");

/**
 * POST /api/music/recommend
 * Body: { text: string, limit?: number, sessionId?: string }
 * Detects emotion from text and returns song recommendations, saves to DB.
 */
const recommend = async (req, res, next) => {
  try {
    const { text, limit = 8, sessionId } = req.body;

    if (!text || typeof text !== "string" || text.trim().length < 2) {
      return res.status(400).json({ error: "Please provide valid text." });
    }

    const safeLimit = Math.min(Math.max(parseInt(limit) || 8, 1), 20);

    // 1. Detect emotion
    const emotionResult = await detectEmotion(text.trim());

    // 2. Fetch music recommendations
    const songs = await getRecommendations(emotionResult.emotion, safeLimit);

    const config = EMOTION_FEATURES[emotionResult.emotion];

    // 3. Save to history
    const historyEntry = await History.create({
      userText: text.trim(),
      detectedEmotion: emotionResult.emotion,
      emotionScore: emotionResult.score,
      allEmotions: emotionResult.allEmotions,
      songs,
      sessionId: sessionId || null,
    });

    res.json({
      success: true,
      historyId: historyEntry._id,
      emotion: {
        name: emotionResult.emotion,
        score: emotionResult.score,
        allEmotions: emotionResult.allEmotions,
        label: config.label,
        color: config.color,
        emoji: config.emoji,
        description: config.description,
      },
      songs,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { recommend };
