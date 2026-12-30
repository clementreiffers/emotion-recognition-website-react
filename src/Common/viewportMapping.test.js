import { describe, expect, it } from "vitest";
import { projectBoxToViewport } from "./viewportMapping";

describe("projectBoxToViewport", () => {
  it("maps normalized box 1:1 when aspect ratios match", () => {
    const rect = projectBoxToViewport(
      { xMin: 0.25, yMin: 0.25, xMax: 0.75, yMax: 0.75 },
      {
        videoWidth: 640,
        videoHeight: 480,
        containerWidth: 640,
        containerHeight: 480,
        isMirrored: false,
      }
    );
    expect(rect).toEqual({ left: 160, top: 120, width: 320, height: 240 });
  });

  it("mirrors X coordinates when isMirrored is true", () => {
    const rect = projectBoxToViewport(
      { xMin: 0.1, yMin: 0.2, xMax: 0.3, yMax: 0.6 },
      {
        videoWidth: 640,
        videoHeight: 480,
        containerWidth: 640,
        containerHeight: 480,
        isMirrored: true,
      }
    );
    expect(rect.left).toBeCloseTo(0.7 * 640);
    expect(rect.width).toBeCloseTo(0.2 * 640);
    expect(rect.top).toBeCloseTo(0.2 * 480);
  });
});
