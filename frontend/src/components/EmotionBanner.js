import React from "react";

const EMOTION_COLORS = {
  joy: "#f59e0b",
  sadness: "#6366f1",
  anger: "#ef4444",
  fear: "#8b5cf6",
  surprise: "#10b981",
  disgust: "#6b7280",
  neutral: "#9ca3af",
};

const EmotionBanner = ({ emotion }) => {
  const color = EMOTION_COLORS[emotion.name] || "#9ca3af";
  const score = Math.round((emotion.score || 0) * 100);

  const otherEmotions = Object.entries(emotion.allEmotions || {})
    .filter(([key]) => key !== emotion.name)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="emotion-banner" style={{ borderColor: `${color}30` }}>
      <div className="emotion-emoji">{emotion.emoji}</div>

      <div className="emotion-info">
        <div className="emotion-label" style={{ color }}>
          {emotion.label}
        </div>
        <div className="emotion-desc">{emotion.description}</div>
        {otherEmotions.length > 0 && (
          <div className="emotion-breakdown">
            {otherEmotions.map(([key, val]) => (
              <span key={key} className="emotion-pill">
                {key} {Math.round(val * 100)}%
              </span>
            ))}
          </div>
        )}
      </div>

      <div>
        <div
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            marginBottom: "0.35rem",
            textAlign: "right",
          }}
        >
          confidence {score}%
        </div>
        <div className="emotion-score-bar">
          <div
            className="emotion-score-fill"
            style={{ width: `${score}%`, background: color }}
          />
        </div>
      </div>
    </div>
  );
};

export default EmotionBanner;
