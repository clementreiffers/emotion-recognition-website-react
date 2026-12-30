import { EMOTIONS } from "../Constants/emotionRecognizer.constant";
import magnifyResults from "./magnifyResults";

const BOX_ALPHA = 0.4;
const SCORE_ALPHA = 0.35;
const GRACE_MS = 200;
const MAX_MATCH_DIST = 0.25;

const centerOf = (box) => ({
  cx: (box.xMin + box.xMax) / 2,
  cy: (box.yMin + box.yMax) / 2,
});

const dist = (a, b) => {
  const ca = centerOf(a);
  const cb = centerOf(b);
  return Math.hypot(ca.cx - cb.cx, ca.cy - cb.cy);
};

const emaBox = (prev, next, alpha = BOX_ALPHA) => ({
  xMin: prev.xMin + alpha * (next.xMin - prev.xMin),
  yMin: prev.yMin + alpha * (next.yMin - prev.yMin),
  xMax: prev.xMax + alpha * (next.xMax - prev.xMax),
  yMax: prev.yMax + alpha * (next.yMax - prev.yMax),
});

const emaScores = (prev, next, alpha = SCORE_ALPHA) => {
  if (!prev || prev.length !== next.length) {
    return Array.from(next);
  }
  const out = new Array(next.length);
  for (let i = 0; i < next.length; i++) {
    out[i] = prev[i] + alpha * (next[i] - prev[i]);
  }
  return out;
};

export const createTracker = () => {
  let tracks = [];

  const updateDetections = (rawDetections, now) => {
    const usedTrackIndices = new Set();
    const nextTracks = [];

    for (const det of rawDetections) {
      let bestIdx = -1;
      let bestDist = MAX_MATCH_DIST;

      for (let i = 0; i < tracks.length; i++) {
        if (usedTrackIndices.has(i)) continue;
        const d = dist(tracks[i].box, det);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }

      if (bestIdx !== -1) {
        usedTrackIndices.add(bestIdx);
        const prev = tracks[bestIdx];
        nextTracks.push({
          box: emaBox(prev.box, det),
          scores: prev.scores,
          label: prev.label,
          lastSeen: now,
        });
      } else {
        nextTracks.push({
          box: det,
          scores: null,
          label: "",
          lastSeen: now,
        });
      }
    }

    for (let i = 0; i < tracks.length; i++) {
      if (!usedTrackIndices.has(i) && now - tracks[i].lastSeen <= GRACE_MS) {
        nextTracks.push(tracks[i]);
      }
    }

    tracks = nextTracks;
    return tracks.map((t) => t.box);
  };

  const updateScores = (scoresList) => {
    for (let i = 0; i < tracks.length && i < scoresList.length; i++) {
      const smoothed = emaScores(tracks[i].scores, scoresList[i]);
      tracks[i].scores = smoothed;
      tracks[i].label = magnifyResults(EMOTIONS)(smoothed);
    }
    return tracks.map((t) => t.label);
  };

  const getLabels = () => tracks.map((t) => t.label);

  return { updateDetections, updateScores, getLabels };
};
