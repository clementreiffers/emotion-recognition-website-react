import React from "react";
import { EMOTIONS } from "../Constants/emotionRecognizer.constant";

const DEFAULT_BREAKDOWN = EMOTIONS.map((e) => ({
  id: e.id,
  label: e.label,
  score: 0,
  percentage: 0,
}));

const EmotionBreakdown = ({ breakdown, isModelLoaded }) => {
  const hasPrediction = breakdown && breakdown.length > 0;
  const items = hasPrediction ? breakdown : DEFAULT_BREAKDOWN;
  const top = hasPrediction ? items[0] : null;

  return (
    <section className="emotion-panel" aria-label="Emotion analysis">
      <div className="dominant-row">
        <div className="dominant-meta">
          <span className="dominant-kicker">Dominant emotion</span>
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

export default EmotionBreakdown;
