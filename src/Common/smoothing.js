import { EMOTIONS } from "../Constants/emotionRecognizer.constant";
import { rankEmotions } from "./magnifyResults";

const BOX_ALPHA = 0.75;
const SCORE_ALPHA = 0.35;
const GRACE_MS = 450;
const MIN_HITS = 3;
const MAX_NORM_DIST = 1.25;
const HYSTERESIS_RATIO = 1.15;

const centerOf = (box) => ({
  cx: (box.xMin + box.xMax) / 2,
  cy: (box.yMin + box.yMax) / 2,
});

const boxArea = (box) =>
  Math.max(0, box.xMax - box.xMin) * Math.max(0, box.yMax - box.yMin);

const boxDiag = (box) =>
  Math.hypot(
    Math.max(0.01, box.xMax - box.xMin),
    Math.max(0.01, box.yMax - box.yMin)
  );

const computeIoU = (a, b) => {
  const x1 = Math.max(a.xMin, b.xMin);
  const y1 = Math.max(a.yMin, b.yMin);
  const x2 = Math.min(a.xMax, b.xMax);
  const y2 = Math.min(a.yMax, b.yMax);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  if (inter <= 0) return 0;
  const union = boxArea(a) + boxArea(b) - inter;
  return union > 0 ? inter / union : 0;
};

const matchCost = (trackBox, detBox) => {
  const ca = centerOf(trackBox);
  const cb = centerOf(detBox);
  const diag = Math.max(boxDiag(trackBox), boxDiag(detBox));
  const normDist = Math.hypot(ca.cx - cb.cx, ca.cy - cb.cy) / diag;
  const iou = computeIoU(trackBox, detBox);

  if (iou <= 0.05 && normDist > MAX_NORM_DIST) {
    return Infinity;
  }
  return normDist - iou;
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

const allocateSlotId = (usedIds) => {
  let id = 1;
  while (usedIds.has(id)) {
    id++;
  }
  usedIds.add(id);
  return id;
};

export const createTracker = () => {
  let tracks = [];
  let primaryId = null;

  const updateDetections = (rawDetections, now) => {
    const pairs = [];
    for (let ti = 0; ti < tracks.length; ti++) {
      for (let di = 0; di < rawDetections.length; di++) {
        const cost = matchCost(tracks[ti].box, rawDetections[di]);
        if (Number.isFinite(cost)) {
          pairs.push({ ti, di, cost });
        }
      }
    }
    pairs.sort((a, b) => a.cost - b.cost);

    const matchedTracks = new Set();
    const matchedDets = new Set();
    const nextTracks = [];

    for (const { ti, di } of pairs) {
      if (matchedTracks.has(ti) || matchedDets.has(di)) continue;
      matchedTracks.add(ti);
      matchedDets.add(di);
      const prev = tracks[ti];
      nextTracks.push({
        ...prev,
        box: emaBox(prev.box, rawDetections[di]),
        hits: prev.hits + 1,
        lastSeen: now,
      });
    }

    for (let ti = 0; ti < tracks.length; ti++) {
      if (!matchedTracks.has(ti) && now - tracks[ti].lastSeen <= GRACE_MS) {
        nextTracks.push(tracks[ti]);
      }
    }

    const usedIds = new Set(nextTracks.map((t) => t.id));

    for (let di = 0; di < rawDetections.length; di++) {
      if (matchedDets.has(di)) continue;
      nextTracks.push({
        id: allocateSlotId(usedIds),
        box: rawDetections[di],
        scores: null,
        breakdown: [],
        hits: 1,
        lastSeen: now,
      });
    }

    tracks = nextTracks.sort((a, b) => a.id - b.id);
    return getTracks();
  };

  const updateScoresById = (scoresById) => {
    for (const track of tracks) {
      const nextScores = scoresById[track.id];
      if (!nextScores) continue;
      const smoothed = emaScores(track.scores, nextScores);
      track.scores = smoothed;
      track.breakdown = rankEmotions(EMOTIONS, smoothed);
    }
  };

  const getTracks = () =>
    tracks
      .filter((t) => t.hits >= MIN_HITS)
      .map((t) => ({
        id: t.id,
        box: t.box,
        breakdown: t.breakdown || [],
      }));

  const getPrimaryId = () => {
    const confirmed = tracks.filter((t) => t.hits >= MIN_HITS);
    if (!confirmed.length) {
      primaryId = null;
      return null;
    }

    let largest = confirmed[0];
    let largestArea = boxArea(largest.box);
    for (let i = 1; i < confirmed.length; i++) {
      const area = boxArea(confirmed[i].box);
      if (area > largestArea) {
        largestArea = area;
        largest = confirmed[i];
      }
    }

    const currentPrimary = confirmed.find((t) => t.id === primaryId);
    if (!currentPrimary) {
      primaryId = largest.id;
      return primaryId;
    }

    const currentArea = boxArea(currentPrimary.box);
    if (largest.id !== currentPrimary.id && largestArea > currentArea * HYSTERESIS_RATIO) {
      primaryId = largest.id;
    }
    return primaryId;
  };

  return {
    updateDetections,
    updateScoresById,
    getTracks,
    getPrimaryId,
  };
};
