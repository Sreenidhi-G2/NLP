import React from "react";
import TextInput from "../components/TextInput";
import EmotionBanner from "../components/EmotionBanner";
import SongCard from "../components/SongCard";
import SkeletonGrid from "../components/SkeletonGrid";
import FeedbackBar from "../components/FeedbackBar";
import { useRecommend } from "../hooks/useRecommend";

const Home = () => {
  const { loading, error, emotion, songs, feedback, recommend, submitFeedback, clear } =
    useRecommend();

  return (
    <main className="main">
      {/* Hero */}
      <div className="hero">
        <div className="hero-eyebrow">
          <span>◈</span> AI-powered mood detection
        </div>
        <h1>
          Music that understands
          <br />
          how you feel
        </h1>
        <p>
          Tell us what's on your mind. Our NLP model reads your emotions and
          curates the perfect soundtrack for your moment.
        </p>
      </div>

      {/* Input */}
      <TextInput onSubmit={recommend} loading={loading} />

      {/* Error */}
      {error && <div className="error-box">⚠ {error}</div>}

      {/* Loading skeletons */}
      {loading && (
        <>
          <div
            className="skeleton"
            style={{ height: 80, borderRadius: 16, marginBottom: "1.5rem" }}
          />
          <SkeletonGrid count={8} />
        </>
      )}

      {/* Results */}
      {!loading && emotion && (
        <>
          <EmotionBanner emotion={emotion} />

          <FeedbackBar
            feedback={feedback}
            onFeedback={submitFeedback}
            onReset={clear}
          />

          <div className="songs-header">
            <span className="songs-title">Recommended for you</span>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              {songs.length} tracks
            </span>
          </div>

          <div className="songs-grid">
            {songs.map((song, i) => (
              <SongCard key={song.spotifyId || i} song={song} index={i} />
            ))}
          </div>
        </>
      )}

      {/* Initial empty state */}
      {!loading && !emotion && !error && (
        <div className="empty-state">
          <div className="empty-state-icon">🎧</div>
          <h3>Your playlist awaits</h3>
          <p>Type how you're feeling above to get started</p>
        </div>
      )}
    </main>
  );
};

export default Home;
