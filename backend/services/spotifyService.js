const axios = require("axios");
const EMOTION_FEATURES = require("../config/emotionConfig");

let spotifyToken = null;
let tokenExpiry = null;

// console.log("Spotify Client ID:", process.env.SPOTIFY_CLIENT_ID);
// console.log("Spotify Client Secret:", process.env.SPOTIFY_CLIENT_SECRET);

// Get / refresh Spotify client credentials token
const getSpotifyToken = async () => {
  if (spotifyToken && tokenExpiry && Date.now() < tokenExpiry) return spotifyToken;

  const credentials = Buffer.from(
    `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
  ).toString("base64");

  const { data } = await axios.post(
    "https://accounts.spotify.com/api/token",
    "grant_type=client_credentials",
    {
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  spotifyToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000;

  return spotifyToken;
};


/**
 * Fetch song recommendations from Spotify based on detected emotion.
 * Uses audio feature seeds + genre seeds for targeted results.
 */
const getRecommendations = async (emotion, limit = 10) => {
  try {
    const token = await getSpotifyToken();

    const queryMap = {
      joy: "happy upbeat songs",
      sadness: "sad emotional songs",
      anger: "intense rock metal",
      fear: "dark ambient music",
      surprise: "energetic pop songs",
      disgust: "grunge rock",
      neutral: "chill music",
    };

    const query = queryMap[emotion] || "chill music";

    const { data } = await axios.get(
      "https://api.spotify.com/v1/search",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          q: query,
          type: "track",
          limit,
        },
      }
    );

    return data.tracks.items.map((track) => ({
      spotifyId: track.id,
      name: track.name,
      artist: track.artists.map((a) => a.name).join(", "),
      album: track.album.name,
      previewUrl: track.preview_url,
      imageUrl: track.album.images[0]?.url || null,
      externalUrl: track.external_urls.spotify,
      duration: track.duration_ms,
    }));
  } catch (err) {
    console.error("Spotify ERROR:", err.response?.data || err.message);
    return getMockRecommendations(emotion, {}, limit);
  }
};

// Mock data for development without Spotify credentials
const getMockRecommendations = (emotion, config, limit) => {
  const mockSongs = {
    joy: [
      { name: "Happy", artist: "Pharrell Williams", album: "G I R L" },
      { name: "Can't Stop the Feeling!", artist: "Justin Timberlake", album: "Trolls" },
      { name: "Good as Hell", artist: "Lizzo", album: "Cuz I Love You" },
      { name: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", album: "Uptown Special" },
      { name: "Dancing Queen", artist: "ABBA", album: "Arrival" },
    ],
    sadness: [
      { name: "The Night We Met", artist: "Lord Huron", album: "Strange Trails" },
      { name: "Skinny Love", artist: "Bon Iver", album: "For Emma, Forever Ago" },
      { name: "Someone Like You", artist: "Adele", album: "21" },
      { name: "Liability", artist: "Lorde", album: "Melodrama" },
      { name: "Hurt", artist: "Johnny Cash", album: "American IV" },
    ],
    anger: [
      { name: "Break Stuff", artist: "Limp Bizkit", album: "Significant Other" },
      { name: "Killing in the Name", artist: "Rage Against the Machine", album: "RATM" },
      { name: "Given Up", artist: "Linkin Park", album: "Minutes to Midnight" },
      { name: "Bodies", artist: "Drowning Pool", album: "Sinner" },
      { name: "Chop Suey!", artist: "System of a Down", album: "Toxicity" },
    ],
    fear: [
      { name: "The Becoming", artist: "Nine Inch Nails", album: "The Downward Spiral" },
      { name: "Fade to Black", artist: "Metallica", album: "Ride the Lightning" },
      { name: "Black Hole Sun", artist: "Soundgarden", album: "Superunknown" },
      { name: "Closer to Grey", artist: "Chromatics", album: "Closer to Grey" },
      { name: "Venus in Furs", artist: "The Velvet Underground", album: "VU" },
    ],
    surprise: [
      { name: "Mr. Brightside", artist: "The Killers", album: "Hot Fuss" },
      { name: "Take On Me", artist: "a-ha", album: "Hunting High and Low" },
      { name: "Tainted Love", artist: "Soft Cell", album: "Non-Stop Erotic Cabaret" },
      { name: "Bizarre Love Triangle", artist: "New Order", album: "Brotherhood" },
      { name: "Girls Just Want to Have Fun", artist: "Cyndi Lauper", album: "She's So Unusual" },
    ],
    disgust: [
      { name: "Smells Like Teen Spirit", artist: "Nirvana", album: "Nevermind" },
      { name: "Creep", artist: "Radiohead", album: "Pablo Honey" },
      { name: "Bulls on Parade", artist: "RATM", album: "Evil Empire" },
      { name: "Jeremy", artist: "Pearl Jam", album: "Ten" },
      { name: "Welcome to the Black Parade", artist: "MCR", album: "The Black Parade" },
    ],
    neutral: [
      { name: "Float On", artist: "Modest Mouse", album: "Good News for People" },
      { name: "Holocene", artist: "Bon Iver", album: "Bon Iver" },
      { name: "Electric Feel", artist: "MGMT", album: "Oracular Spectacular" },
      { name: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming" },
      { name: "Such Great Heights", artist: "The Postal Service", album: "Give Up" },
    ],
  };

  const songs = (mockSongs[emotion] || mockSongs.neutral).slice(0, limit);
  return songs.map((s, i) => ({
    spotifyId: `mock_${emotion}_${i}`,
    name: s.name,
    artist: s.artist,
    album: s.album,
    previewUrl: null,
    imageUrl: `https://picsum.photos/seed/${emotion}${i}/300/300`,
    externalUrl: `https://open.spotify.com`,
    duration: 180000 + Math.random() * 120000,
  }));
};

module.exports = { getRecommendations };
