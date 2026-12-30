import { loadModel } from "../Common/tensorflowModel";
import { predictBatchScoresAsync } from "../Common/tensorflowPredictions";

let model = null;
let tfRef = null;

self.onmessage = async (event) => {
  const { type, id } = event.data;

  if (type === "init") {
    try {
      const { url, isGraphModel, dbKey } = event.data;
      const loaded = await loadModel(
        url,
        (fraction) => {
          self.postMessage({ type: "progress", fraction });
        },
        { isGraphModel, dbKey }
      );
      model = loaded.model;
      tfRef = loaded.tf;
      self.postMessage({
        type: "ready",
        backend: loaded.backend,
      });
    } catch (err) {
      self.postMessage({
        type: "error",
        id,
        message: err?.message || "Worker init failed",
      });
    }
    return;
  }

  if (type === "infer") {
    const { bitmap, boxes } = event.data;
    const t0 = performance.now();
    try {
      const scoresList = await predictBatchScoresAsync(model, bitmap, boxes);
      const inferMs = performance.now() - t0;
      const numTensors = tfRef ? tfRef.memory().numTensors : 0;
      self.postMessage({
        type: "result",
        id,
        scoresList: scoresList.map((s) => Array.from(s)),
        inferMs,
        numTensors,
      });
    } catch (err) {
      self.postMessage({
        type: "error",
        id,
        message: err?.message || "Worker inference failed",
      });
    } finally {
      if (bitmap && typeof bitmap.close === "function") {
        bitmap.close();
      }
    }
  }
};
