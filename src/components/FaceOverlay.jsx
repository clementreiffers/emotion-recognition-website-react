import React from "react";
import { projectBoxToViewport } from "../Common/viewportMapping";

const FaceOverlay = ({
  tracks,
  primaryFaceId,
  viewportSize,
  videoSize,
  isMirrored,
}) => {
  if (!tracks?.length || !viewportSize.width || !videoSize.width) {
    return null;
  }

  return (
    <div className="face-overlay" aria-hidden="true">
      {tracks.map((track) => {
        const rect = projectBoxToViewport(track.box, {
          videoWidth: videoSize.width,
          videoHeight: videoSize.height,
          containerWidth: viewportSize.width,
          containerHeight: viewportSize.height,
          isMirrored,
        });
        if (!rect) return null;

        const top = track.breakdown?.[0];
        const label = top
          ? `#${track.id} ${top.label} ${top.percentage}%`
          : `#${track.id} ...`;

        return (
          <div
            key={track.id}
            className={`face-reticle ${track.id === primaryFaceId ? "is-primary" : ""}`}
            style={{
              transform: `translate3d(${rect.left.toFixed(1)}px, ${rect.top.toFixed(1)}px, 0)`,
              width: `${rect.width.toFixed(1)}px`,
              height: `${rect.height.toFixed(1)}px`,
            }}
          >
            <span className="reticle-corner tl" />
            <span className="reticle-corner tr" />
            <span className="reticle-corner bl" />
            <span className="reticle-corner br" />
            <span className="reticle-tag">{label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default FaceOverlay;
