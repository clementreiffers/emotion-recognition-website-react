import { describe, expect, it } from "vitest";
import magnifyResults, { rankEmotions } from "./magnifyResults";
import { EMOTIONS } from "../Constants/emotionRecognizer.constant";

describe("magnifyResults & rankEmotions", () => {
  it("returns the highest scoring emotion with truncated percentage", () => {
    const scores = [0.05, 0.01, 0.02, 0.789, 0.1, 0.02, 0.011];
    expect(magnifyResults(EMOTIONS)(scores)).toBe("Happy : 78 %");
  });

  it("ranks all emotions in descending order", () => {
    const scores = [0.05, 0.01, 0.02, 0.789, 0.1, 0.02, 0.011];
    const ranked = rankEmotions(EMOTIONS, scores);
    expect(ranked[0]).toMatchObject({ id: "happy", label: "Happy", percentage: 78 });
    expect(ranked[1]).toMatchObject({ id: "neutral", label: "Neutral", percentage: 10 });
    expect(ranked).toHaveLength(7);
  });

  it("handles all-zero scores without crashing", () => {
    const scores = [0, 0, 0, 0, 0, 0, 0];
    expect(magnifyResults(EMOTIONS)(scores)).toBe("Angry : 0 %");
  });
});
