import { describe, expect, it } from "vitest";
import { createTracker } from "./smoothing";

describe("createTracker", () => {
  it("smooths bounding boxes across frames", () => {
    const tracker = createTracker();
    const first = tracker.updateDetections(
      [{ xMin: 0.1, yMin: 0.1, xMax: 0.3, yMax: 0.3 }],
      100
    );
    expect(first[0].xMin).toBeCloseTo(0.1);

    const second = tracker.updateDetections(
      [{ xMin: 0.2, yMin: 0.1, xMax: 0.4, yMax: 0.3 }],
      120
    );
    expect(second[0].xMin).toBeCloseTo(0.175);
  });

  it("keeps box during grace period and drops after expiry", () => {
    const tracker = createTracker();
    tracker.updateDetections(
      [{ xMin: 0.1, yMin: 0.1, xMax: 0.3, yMax: 0.3 }],
      100
    );

    const withinGrace = tracker.updateDetections([], 250);
    expect(withinGrace).toHaveLength(1);

    const afterGrace = tracker.updateDetections([], 350);
    expect(afterGrace).toHaveLength(0);
  });

  it("smooths emotion scores and returns primary breakdown", () => {
    const tracker = createTracker();
    tracker.updateDetections(
      [{ xMin: 0.1, yMin: 0.1, xMax: 0.3, yMax: 0.3 }],
      100
    );
    tracker.updateScores([[0, 0, 0, 0.8, 0.2, 0, 0]]);
    const primary = tracker.getPrimaryBreakdown();
    expect(primary[0]).toMatchObject({ id: "happy", label: "Happy", percentage: 80 });
    expect(primary[1]).toMatchObject({ id: "neutral", label: "Neutral", percentage: 20 });
  });
});
