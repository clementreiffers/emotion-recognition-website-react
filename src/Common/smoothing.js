import { EMOTIONS } from "../Constants/emotionRecognizer.constant";
import { rankEmotions } from "./magnifyResults";

const BOX_ALPHA = 0.75;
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

const boxArea = (box) =>
  Math.max(0, box.xMax - box.xMin) * Math.max(0, box.yMax - box.yMin);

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
  let nextId = 1;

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
          id: prev.id,
          box: emaBox(prev.box, det),
          scores: prev.scores,
          breakdown: prev.breakdown,
          lastSeen: now,
        });
      } else {
        nextTracks.push({
          id: nextId++,
          box: det,
          scores: null,
          breakdown: [],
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
    if (!tracks.length) {
      nextId = 1;
    }
    return tracks.map((t) => t.box);
  };

  const updateScores = (scoresList) => {
    for (let i = 0; i < tracks.length && i < scoresList.length; i++) {
      const smoothed = emaScores(tracks[i].scores, scoresList[i]);
      tracks[i].scores = smoothed;
      tracks[i].breakdown = rankEmotions(EMOTIONS, smoothed);
    }
    return tracks.map((t) => t.breakdown);
  };

  const getPrimaryBreakdown = () => {
    if (!tracks.length) return [];
    let bestIdx = 0;
    let bestArea = boxArea(tracks[0].box);
    for (let i = 1; i < tracks.length; i++) {
      const area = boxArea(tracks[i].box);
      if (area > bestArea) {
        bestArea = area;
        bestIdx = i;
      }
    }
    return tracks[bestIdx].breakdown || [];
  };

  const getFaceCount = () => tracks.length;

  const getTracks = () =>
    tracks.map((t) => ({
      id: t.id,
      box: t.box,
      breakdown: t.breakdown || [],
    }));

  return {
    updateDetections,
    updateScores,
    getPrimaryBreakdown,
    getFaceCount,
    getTracks,
  };
};
