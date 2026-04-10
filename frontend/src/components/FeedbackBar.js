import React from "react";

const FeedbackBar = ({ feedback, onFeedback, onReset }) => (
  <div className="feedback-section">
    <span className="feedback-label">
      {feedback
        ? feedback === "liked"
          ? "👍 Glad you liked it! Your feedback helps improve recommendations."
          : "👎 Noted! We'll do better next time."
        : "Did these recommendations match your mood?"}
    </span>
    {!feedback && (
      <>
        <button
          className="feedback-btn"
          onClick={() => onFeedback("liked")}
        >
          👍 Yes
        </button>
        <button
          className="feedback-btn"
          onClick={() => onFeedback("disliked")}
        >
          👎 No
        </button>
      </>
    )}
    <button className="btn btn-ghost" onClick={onReset} style={{ marginLeft: "auto" }}>
      Try again
    </button>
  </div>
);

export default FeedbackBar;
