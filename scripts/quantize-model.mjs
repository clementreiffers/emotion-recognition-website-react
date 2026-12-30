import fs from "node:fs";
import path from "node:path";
import * as tf from "@tensorflow/tfjs";

const BASE_URL =
  "https://raw.githubusercontent.com/clementreiffers/emotion-recognition-website/main/resnet50js_ferplus";
const CACHE_DIR =
  "/private/var/folders/fj/81wx7t_x5mn8tc6_ybv2kp540000gp/T/opencode/resnet50_f32";
const OUT_DIR = path.resolve("public/models/resnet50js_ferplus_q");
const SHARD_MAX_BYTES = 4 * 1024 * 1024; // 4 MiB per shard

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });

const downloadIfMissing = async (url, dest) => {
  if (fs.existsSync(dest)) return;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
};

// IEEE 754 float32 -> float16 (uint16)
const float32ToFloat16 = (() => {
  const f32 = new Float32Array(1);
  const u32 = new Uint32Array(f32.buffer);
  return (val) => {
    f32[0] = val;
    const x = u32[0];
    const sign = (x >> 16) & 0x8000;
    let mantissa = x & 0x007fffff;
    let exp = ((x >> 23) & 0xff) - 127 + 15;

    if (exp <= 0) {
      if (exp < -10) return sign;
      mantissa = (mantissa | 0x00800000) >> (1 - exp);
      return sign | (mantissa >> 13);
    }
    if (exp === 0xff - 127 + 15) {
      return sign | 0x7c00 | (mantissa ? 1 : 0);
    }
    if (exp > 30) {
      return sign | 0x7c00;
    }
    return sign | (exp << 10) | (mantissa >> 13);
  };
})();

const quantizeUint8 = (floatArr) => {
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < floatArr.length; i++) {
    const v = floatArr[i];
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const range = max - min;
  const scale = range === 0 ? 1 : range / 255;
  const q = new Uint8Array(floatArr.length);
  for (let i = 0; i < floatArr.length; i++) {
    q[i] = Math.round((floatArr[i] - min) / scale);
  }
  return {
    buffer: Buffer.from(q.buffer),
    quantization: { dtype: "uint8", min, scale },
  };
};

const quantizeFloat16 = (floatArr) => {
  const q = new Uint16Array(floatArr.length);
  for (let i = 0; i < floatArr.length; i++) {
    q[i] = float32ToFloat16(floatArr[i]);
  }
  return {
    buffer: Buffer.from(q.buffer),
    quantization: { dtype: "float16" },
  };
};

const buildQuantizedModel = (modelJson, rawBuffer, mode, outDir) => {
  ensureDir(outDir);
  const cloned = structuredClone(modelJson);
  const group = cloned.weightsManifest[0];
  const chunks = [];
  let offset = 0;

  const newWeights = group.weights.map((spec) => {
    const numElements = spec.shape.reduce((a, b) => a * b, 1);
    const byteLen = numElements * 4;
    const slice = rawBuffer.subarray(offset, offset + byteLen);
    offset += byteLen;

    const floatArr = new Float32Array(
      slice.buffer,
      slice.byteOffset,
      numElements
    );

    if (spec.dtype === "float32" && spec.shape.length >= 2) {
      const { buffer, quantization } =
        mode === "uint8" ? quantizeUint8(floatArr) : quantizeFloat16(floatArr);
      chunks.push(buffer);
      return { ...spec, quantization };
    }

    chunks.push(Buffer.from(slice));
    return spec;
  });

  const combined = Buffer.concat(chunks);
  const totalShards = Math.ceil(combined.length / SHARD_MAX_BYTES);
  const shardPaths = [];

  for (let i = 0; i < totalShards; i++) {
    const start = i * SHARD_MAX_BYTES;
    const end = Math.min(start + SHARD_MAX_BYTES, combined.length);
    const filename = `group1-shard${i + 1}of${totalShards}.bin`;
    fs.writeFileSync(path.join(outDir, filename), combined.subarray(start, end));
    shardPaths.push(filename);
  }

  group.paths = shardPaths;
  group.weights = newWeights;
  fs.writeFileSync(
    path.join(outDir, "model.json"),
    JSON.stringify(cloned)
  );

  return { totalBytes: combined.length, totalShards };
};

const loadLocalLayersModel = async (dir) => {
  const modelJson = JSON.parse(
    fs.readFileSync(path.join(dir, "model.json"), "utf8")
  );
  const group = modelJson.weightsManifest[0];
  const buffers = group.paths.map((p) =>
    fs.readFileSync(path.join(dir, p))
  );
  const weightData = Buffer.concat(buffers);
  const ab = weightData.buffer.slice(
    weightData.byteOffset,
    weightData.byteOffset + weightData.byteLength
  );

  return tf.loadLayersModel(
    tf.io.fromMemory({
      modelTopology: modelJson.modelTopology,
      weightSpecs: group.weights,
      weightData: ab,
    })
  );
};

const evaluateFidelity = async (f32Model, qModel) => {
  const numSamples = 6;
  const inputs = [];
  for (let k = 0; k < numSamples; k++) {
    const arr = new Float32Array(80 * 80 * 3);
    for (let y = 0; y < 80; y++) {
      for (let x = 0; x < 80; x++) {
        const idx = (y * 80 + x) * 3;
        const cx = (x - 40) / 40;
        const cy = (y - 40) / 40;
        const r = Math.sqrt(cx * cx + cy * cy);
        const base = Math.max(
          0,
          Math.min(
            255,
            180 - r * 120 + Math.sin(x * 0.2 + k) * 40 + Math.cos(y * 0.15 + k * 2) * 35
          )
        );
        arr[idx] = Math.min(255, Math.max(0, base + k * 10));
        arr[idx + 1] = Math.min(255, Math.max(0, base - k * 5));
        arr[idx + 2] = Math.min(255, Math.max(0, base - 20 + k * 8));
      }
    }
    inputs.push(tf.tensor4d(arr, [1, 80, 80, 3]));
  }

  let top1Matches = 0;
  let maxAbsDiff = 0;

  for (const input of inputs) {
    const p1 = await f32Model.predict(input).data();
    const p2 = await qModel.predict(input).data();

    let b1 = 0;
    let b2 = 0;
    for (let j = 0; j < p1.length; j++) {
      if (p1[j] > p1[b1]) b1 = j;
      if (p2[j] > p2[b2]) b2 = j;
      const diff = Math.abs(p1[j] - p2[j]);
      if (diff > maxAbsDiff) maxAbsDiff = diff;
    }
    if (b1 === b2) top1Matches++;
    input.dispose();
  }

  return {
    top1Agreement: top1Matches / numSamples,
    maxAbsDiff,
  };
};

const main = async () => {
  ensureDir(CACHE_DIR);
  const modelJsonPath = path.join(CACHE_DIR, "model.json");
  await downloadIfMissing(`${BASE_URL}/model.json`, modelJsonPath);

  const modelJson = JSON.parse(fs.readFileSync(modelJsonPath, "utf8"));
  const shardPaths = modelJson.weightsManifest[0].paths;

  console.log(`Downloading ${shardPaths.length} float32 shards if needed...`);
  for (const shard of shardPaths) {
    await downloadIfMissing(
      `${BASE_URL}/${shard}`,
      path.join(CACHE_DIR, shard)
    );
  }

  const rawBuffer = Buffer.concat(
    shardPaths.map((s) => fs.readFileSync(path.join(CACHE_DIR, s)))
  );
  console.log(
    `Original float32 size: ${(rawBuffer.length / 1024 / 1024).toFixed(2)} MiB`
  );

  const tmpU8 = path.join(CACHE_DIR, "out_uint8");
  const tmpF16 = path.join(CACHE_DIR, "out_float16");

  const u8Info = buildQuantizedModel(modelJson, rawBuffer, "uint8", tmpU8);
  const f16Info = buildQuantizedModel(modelJson, rawBuffer, "float16", tmpF16);

  console.log(
    `uint8 size: ${(u8Info.totalBytes / 1024 / 1024).toFixed(2)} MiB (${u8Info.totalShards} shards)`
  );
  console.log(
    `float16 size: ${(f16Info.totalBytes / 1024 / 1024).toFixed(2)} MiB (${f16Info.totalShards} shards)`
  );

  await tf.setBackend("cpu");
  await tf.ready();

  const f32Model = await loadLocalLayersModel(CACHE_DIR);
  const u8Model = await loadLocalLayersModel(tmpU8);
  const f16Model = await loadLocalLayersModel(tmpF16);

  const u8Fidelity = await evaluateFidelity(f32Model, u8Model);
  const f16Fidelity = await evaluateFidelity(f32Model, f16Model);

  console.log("uint8 fidelity:", u8Fidelity);
  console.log("float16 fidelity:", f16Fidelity);

  const chosenDir =
    u8Fidelity.top1Agreement >= 0.99 && u8Fidelity.maxAbsDiff < 0.01
      ? tmpU8
      : tmpF16;
  const chosenName = chosenDir === tmpU8 ? "uint8" : "float16";

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  ensureDir(OUT_DIR);
  for (const file of fs.readdirSync(chosenDir)) {
    fs.copyFileSync(path.join(chosenDir, file), path.join(OUT_DIR, file));
  }

  console.log(`Selected ${chosenName} model -> ${OUT_DIR}`);
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
