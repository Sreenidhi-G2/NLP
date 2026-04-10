import React, { useEffect } from "react";
import { useHistory } from "../hooks/useHistory";

const EMOTION_COLORS = {
  joy: "#f59e0b", sadness: "#6366f1", anger: "#ef4444",
  fear: "#8b5cf6", surprise: "#10b981", disgust: "#6b7280", neutral: "#9ca3af",
};

const EMOTION_EMOJIS = {
  joy: "✨", sadness: "🌧️", anger: "🔥",
  fear: "🌑", surprise: "⚡", disgust: "🌪️", neutral: "🎵",
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
};

const History = () => {
  const { history, loading, error, fetchHistory, deleteEntry } = useHistory();

  useEffect(() => { fetchHistory(); }, [fetchHistory]);

  if (loading) {
    return (
      <main className="main">
        <div className="page-title">History</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="skeleton"
              style={{ height: 80, borderRadius: 16 }}
            />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <div className="page-title">History</div>
      <div className="page-subtitle">
        Your recent mood-to-music sessions
      </div>

      {error && <div className="error-box">⚠ {error}</div>}

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No history yet</h3>
          <p>
            Your recommendation sessions will appear here after your first
            search.
          </p>
        </div>
      ) : (
        <div className="history-grid">
          {history.map((item) => {
            const color = EMOTION_COLORS[item.detectedEmotion] || "#9ca3af";
            const emoji = EMOTION_EMOJIS[item.detectedEmotion] || "🎵";
            return (
              <div key={item._id} className="history-item">
                <div
                  className="history-emotion-dot"
                  style={{ background: `${color}20`, color }}
                >
                  {emoji}
                </div>
                <div className="history-content">
                  <div className="history-text">"{item.userText}"</div>
                  <div className="history-meta">
                    <span>{formatDate(item.createdAt)}</span>
                    <span>·</span>
                    <span>{item.songs?.length || 0} songs</span>
                    {item.feedback && (
                      <>
                        <span>·</span>
                        <span>{item.feedback === "liked" ? "👍" : "👎"}</span>
                      </>
                    )}
                  </div>
                </div>
                <div
                  className="history-tag"
                  style={{
                    background: `${color}15`,
                    color,
                    border: `1px solid ${color}30`,
                  }}
                >
                  {item.detectedEmotion}
                </div>
                <button
                  className="btn-icon"
                  onClick={() => deleteEntry(item._id)}
                  title="Delete"
                  style={{ marginLeft: "0.5rem" }}
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default History;
