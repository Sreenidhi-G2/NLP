# 🎵 Moodify — Emotion-Based Music Recommender

> Tell us how you feel. We find the music that matches.

## Project Structure

```
emotion-music/
├── frontend/          # React app (CRA)
│   └── src/
│       ├── assets/    # Global CSS
│       ├── components/  # Reusable UI components
│       ├── context/   # React Context (global state)
│       ├── hooks/     # Custom hooks (useRecommend, useHistory)
│       ├── pages/     # Home, History
│       └── services/  # Axios API layer
│
└── backend/           # Express + MongoDB (MVC)
    ├── config/        # DB connection, emotionConfig
    ├── controllers/   # emotionController, musicController, historyController
    ├── models/        # History mongoose model
    ├── routes/        # emotionRoutes, musicRoutes, historyRoutes
    └── services/      # emotionService (HuggingFace), spotifyService
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| NLP | HuggingFace `j-hartmann/emotion-english-distilroberta-base` |
| Music | Spotify Web API |

## Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Fill in your keys in .env
npm install
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm start
```

## API Keys Setup

### Spotify
1. Go to https://developer.spotify.com/dashboard
2. Create an app → copy Client ID and Client Secret
3. Paste into `backend/.env`

### HuggingFace
1. Go to https://huggingface.co/settings/tokens
2. Create a read token
3. Paste into `backend/.env` as `HUGGINGFACE_API_KEY`

> **No API keys?** The app runs with mock data automatically — great for local development.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/emotion/detect` | Detect emotion from text |
| POST | `/api/music/recommend` | Get song recommendations |
| GET | `/api/history` | Fetch recommendation history |
| PATCH | `/api/history/:id/feedback` | Submit liked/disliked feedback |
| DELETE | `/api/history/:id` | Delete a history entry |

## Emotion → Music Mapping

| Emotion | Valence | Energy | Genres |
|---------|---------|--------|--------|
| Joy | High | High | pop, dance |
| Sadness | Low | Low | acoustic, singer-songwriter |
| Anger | Low | Very High | metal, rock |
| Fear | Low | Medium | ambient, dark-ambient |
| Surprise | Medium | Medium | electronic, indie |
| Disgust | Low | Medium | grunge, post-punk |
| Neutral | Medium | Medium | chill, lo-fi |

## Next Steps / Improvements

- [ ] Add user authentication (JWT)
- [ ] Spotify OAuth for personalized recommendations
- [ ] Fine-tune emotion model on GoEmotions dataset
- [ ] Audio preview playback in the UI
- [ ] Collaborative filtering based on feedback history
- [ ] Docker + docker-compose setup
