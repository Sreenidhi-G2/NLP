const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
  spotifyId: String,
  name: String,
  artist: String,
  album: String,
  previewUrl: String,
  imageUrl: String,
  externalUrl: String,
  valence: Number,
  energy: Number,
  tempo: Number,
});

const historySchema = new mongoose.Schema(
  {
    userText: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    detectedEmotion: {
      type: String,
      required: true,
      enum: ["joy", "sadness", "anger", "fear", "surprise", "disgust", "neutral"],
    },
    emotionScore: {
      type: Number,
      min: 0,
      max: 1,
    },
    allEmotions: {
      type: Map,
      of: Number,
    },
    songs: [songSchema],
    feedback: {
      type: String,
      enum: ["liked", "disliked", null],
      default: null,
    },
    sessionId: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("History", historySchema);
