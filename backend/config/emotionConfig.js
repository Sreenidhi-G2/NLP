// Maps detected emotions to Spotify audio feature ranges
// valence: 0.0-1.0 (sad to happy), energy: 0.0-1.0, tempo in BPM
const EMOTION_FEATURES = {
  joy: {
    label: "Joy",
    color: "#F59E0B",
    emoji: "✨",
    spotifyParams: {
      min_valence: 0.7,
      max_valence: 1.0,
      min_energy: 0.6,
      max_energy: 1.0,
      target_tempo: 128,
    },
    genres: ["pop", "dance", "happy"],
    description: "Upbeat, feel-good tracks",
  },
  sadness: {
    label: "Sadness",
    color: "#6366F1",
    emoji: "🌧️",
    spotifyParams: {
      min_valence: 0.0,
      max_valence: 0.35,
      min_energy: 0.1,
      max_energy: 0.5,
      target_tempo: 72,
    },
    genres: ["sad", "acoustic", "singer-songwriter"],
    description: "Melancholic, reflective music",
  },
  anger: {
    label: "Anger",
    color: "#EF4444",
    emoji: "🔥",
    spotifyParams: {
      min_valence: 0.1,
      max_valence: 0.5,
      min_energy: 0.7,
      max_energy: 1.0,
      target_tempo: 150,
    },
    genres: ["metal", "rock", "punk"],
    description: "Intense, high-energy tracks",
  },
  fear: {
    label: "Fear",
    color: "#8B5CF6",
    emoji: "🌑",
    spotifyParams: {
      min_valence: 0.0,
      max_valence: 0.4,
      min_energy: 0.3,
      max_energy: 0.7,
      target_tempo: 90,
    },
    genres: ["ambient", "dark-ambient", "soundtrack"],
    description: "Atmospheric, tense soundscapes",
  },
  surprise: {
    label: "Surprise",
    color: "#10B981",
    emoji: "⚡",
    spotifyParams: {
      min_valence: 0.5,
      max_valence: 0.9,
      min_energy: 0.5,
      max_energy: 0.9,
      target_tempo: 120,
    },
    genres: ["electronic", "indie", "alternative"],
    description: "Eclectic, unexpected discoveries",
  },
  disgust: {
    label: "Disgust",
    color: "#6B7280",
    emoji: "🌪️",
    spotifyParams: {
      min_valence: 0.0,
      max_valence: 0.4,
      min_energy: 0.4,
      max_energy: 0.8,
      target_tempo: 100,
    },
    genres: ["grunge", "alternative", "post-punk"],
    description: "Raw, abrasive sounds",
  },
  neutral: {
    label: "Neutral",
    color: "#9CA3AF",
    emoji: "🎵",
    spotifyParams: {
      min_valence: 0.3,
      max_valence: 0.7,
      min_energy: 0.3,
      max_energy: 0.7,
      target_tempo: 100,
    },
    genres: ["chill", "lo-fi", "indie-pop"],
    description: "Balanced, easy-listening tracks",
  },
};

module.exports = EMOTION_FEATURES;
