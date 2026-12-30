import { describe, expect, it } from "vitest";
import magnifyResults from "./magnifyResults";
import { EMOTIONS } from "../Constants/emotionRecognizer.constant";

describe("magnifyResults", () => {
  it("returns the highest scoring emotion with truncated percentage", () => {
    const scores = [0.05, 0.01, 0.02, 0.789, 0.1, 0.02, 0.011];
    expect(magnifyResults(EMOTIONS)(scores)).toBe("😄 happy : 78 %");
  });

  it("handles all-zero scores without crashing", () => {
    const scores = [0, 0, 0, 0, 0, 0, 0];
    expect(magnifyResults(EMOTIONS)(scores)).toBe("😡 angry : 0 %");
  });
});
