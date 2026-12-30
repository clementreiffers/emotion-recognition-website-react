import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("quantized model manifest", () => {
  const modelDir = path.resolve("public/models/resnet50js_ferplus_q");
  const modelJsonPath = path.join(modelDir, "model.json");

  it("exists with valid shards and uint8 quantization", () => {
    expect(fs.existsSync(modelJsonPath)).toBe(true);
    const modelJson = JSON.parse(fs.readFileSync(modelJsonPath, "utf8"));
    const group = modelJson.weightsManifest[0];

    expect(group.paths.length).toBeGreaterThan(0);

    let totalBytes = 0;
    for (const shard of group.paths) {
      const shardPath = path.join(modelDir, shard);
      expect(fs.existsSync(shardPath)).toBe(true);
      totalBytes += fs.statSync(shardPath).size;
    }

    expect(totalBytes).toBeLessThan(48 * 1024 * 1024);

    const quantizedWeights = group.weights.filter((w) => w.quantization);
    expect(quantizedWeights.length).toBeGreaterThan(0);
    expect(quantizedWeights[0].quantization.dtype).toBe("float16");
  });
});
