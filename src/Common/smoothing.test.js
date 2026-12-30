import { describe, expect, it } from "vitest";
import { createTracker } from "./smoothing";

const feedFrames = (tracker, detections, startMs = 100, count = 3) => {
  for (let i = 0; i < count; i++) {
    tracker.updateDetections(detections, startMs + i * 33);
  }
  return tracker.getTracks();
};

describe("createTracker", () => {
  it("requires 3 consecutive frames before exposing a face", () => {
    const tracker = createTracker();
    const box = { xMin: 0.1, yMin: 0.1, xMax: 0.3, yMax: 0.3 };

    tracker.updateDetections([box], 100);
    expect(tracker.getTracks()).toHaveLength(0);

    tracker.updateDetections([box], 133);
    expect(tracker.getTracks()).toHaveLength(0);

    tracker.updateDetections([box], 166);
    expect(tracker.getTracks()).toHaveLength(1);
    expect(tracker.getTracks()[0].id).toBe(1);
  });

  it("keeps stable IDs when detection order swaps and maps scores by ID", () => {
    const tracker = createTracker();
    const faceA = { xMin: 0.1, yMin: 0.2, xMax: 0.25, yMax: 0.45 };
    const faceB = { xMin: 0.6, yMin: 0.2, xMax: 0.75, yMax: 0.45 };

    const tracks = feedFrames(tracker, [faceA, faceB]);
    expect(tracks.map((t) => t.id)).toEqual([1, 2]);

    // Swap order in next frame
    const afterSwap = tracker.updateDetections([faceB, faceA], 220);
    expect(afterSwap.map((t) => t.id)).toEqual([1, 2]);
    expect(afterSwap[0].box.xMin).toBeCloseTo(0.1);
    expect(afterSwap[1].box.xMin).toBeCloseTo(0.6);

    // Async score update by ID
    tracker.updateScoresById({
      2: [0, 0, 0, 0.9, 0.1, 0, 0],
      1: [0, 0, 0, 0.1, 0.9, 0, 0],
    });
    const updated = tracker.getTracks();
    expect(updated[0].breakdown[0].id).toBe("neutral");
    expect(updated[1].breakdown[0].id).toBe("happy");
  });

  it("reuses the lowest available slot ID after a face disappears", () => {
    const tracker = createTracker();
    const faceA = { xMin: 0.1, yMin: 0.2, xMax: 0.25, yMax: 0.45 };
    const faceB = { xMin: 0.6, yMin: 0.2, xMax: 0.75, yMax: 0.45 };

    feedFrames(tracker, [faceA, faceB], 100, 3);
    // Drop faceA past GRACE_MS (450ms)
    tracker.updateDetections([faceB], 700);
    expect(tracker.getTracks().map((t) => t.id)).toEqual([2]);

    // New face should reuse slot #1
    const faceC = { xMin: 0.3, yMin: 0.2, xMax: 0.45, yMax: 0.45 };
    const tracks = feedFrames(tracker, [faceB, faceC], 750, 3);
    expect(tracks.map((t) => t.id)).toEqual([1, 2]);
  });
});
