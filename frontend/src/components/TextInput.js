import React, { useState } from "react";

const MAX_CHARS = 500;

const PLACEHOLDERS = [
  "I feel like everything is falling apart today...",
  "So happy, just got the job I always wanted!",
  "Can't shake this anxious feeling about tomorrow.",
  "Feeling absolutely invincible right now.",
  "Just need something calm to get me through the night.",
];

const TextInput = ({ onSubmit, loading }) => {
  const [text, setText] = useState("");
  const placeholder = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];

  const handleSubmit = () => {
    if (text.trim().length >= 2 && !loading) onSubmit(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  const remaining = MAX_CHARS - text.length;

  return (
    <div className="input-card">
      <label className="input-label" htmlFor="mood-input">
        How are you feeling right now?
      </label>
      <textarea
        id="mood-input"
        className="input-textarea"
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={4}
        disabled={loading}
      />
      <div className="input-footer">
        <span className="char-count" style={{ color: remaining < 50 ? "#ef4444" : undefined }}>
          {remaining} characters left · Ctrl+Enter to submit
        </span>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {text && (
            <button
              className="btn btn-ghost"
              onClick={() => setText("")}
              disabled={loading}
            >
              Clear
            </button>
          )}
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={loading || text.trim().length < 2}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Analyzing...
              </>
            ) : (
              "Find My Music →"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextInput;
