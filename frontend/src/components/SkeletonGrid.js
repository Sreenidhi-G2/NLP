import React from "react";

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton" style={{ aspectRatio: "1", width: "100%" }} />
    <div style={{ padding: "0.9rem" }}>
      <div className="skeleton" style={{ height: 14, width: "80%", marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 12, width: "55%", marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 11, width: "40%" }} />
    </div>
  </div>
);

const SkeletonGrid = ({ count = 8 }) => (
  <div className="songs-grid">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonGrid;
