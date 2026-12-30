import React from "react";
import { EMOTIONS } from "../Constants/emotionRecognizer.constant";

const DEFAULT_BREAKDOWN = EMOTIONS.map((e) => ({
  id: e.id,
  label: e.label,
  score: 0,
  percentage: 0,
}));

const FaceEmotionCard = ({ faceId, breakdown, isModelLoaded, showFaceId }) => {
  const hasPrediction = breakdown && breakdown.length > 0;
  const items = hasPrediction ? breakdown : DEFAULT_BREAKDOWN;
  const top = hasPrediction ? items[0] : null;

  return (
    <section className="emotion-panel" aria-label={`Emotion analysis face ${faceId}`}>
      <div className="dominant-row">
        <div className="dominant-meta">
          <span className="dominant-kicker">
            {showFaceId ? `Face #${faceId} — Dominant` : "Dominant emotion"}
          </span>
          <span className={`dominant-label ${top ? "" : "is-idle"}`}>
            {top
              ? top.label
              : isModelLoaded
                ? "Waiting for face"
                : "Initializing AI"}
          </span>
        </div>
        <span className="dominant-score">{top ? `${top.percentage}%` : "--"}</span>
      </div>

      <div className="distribution-list">
        {items.map((item, idx) => {
          const rowClass =
            hasPrediction && idx === 0
              ? "dist-row is-top"
              : hasPrediction && idx <= 2 && item.percentage >= 5
                ? "dist-row is-secondary"
                : "dist-row";
          const scale = Math.max(0, Math.min(1, item.score));

          return (
            <div key={item.id} className={rowClass}>
              <span className="dist-name">{item.label}</span>
              <div className="dist-bar-track" aria-hidden="true">
                <div
                  className="dist-bar-fill"
                  style={{ transform: `scaleX(${scale})` }}
                />
              </div>
              <span className="dist-pct">{item.percentage}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const EmotionBreakdown = ({ tracks, isModelLoaded }) => {
  if (!tracks || tracks.length === 0) {
    return (
      <div className="emotion-stack">
        <FaceEmotionCard
          faceId={1}
          breakdown={[]}
          isModelLoaded={isModelLoaded}
          showFaceId={false}
        />
      </div>
    );
  }

  const showFaceId = tracks.length > 1;

  return (
    <div className="emotion-stack">
      {tracks.map((track) => (
        <FaceEmotionCard
          key={track.id}
          faceId={track.id}
          breakdown={track.breakdown}
          isModelLoaded={isModelLoaded}
          showFaceId={showFaceId}
        />
      ))}
    </div>
  );
};

export default EmotionBreakdown;
