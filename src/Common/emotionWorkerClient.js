import { loadModel } from "./tensorflowModel";
import { predictBatchScoresAsync } from "./tensorflowPredictions";

export const createEmotionEngine = () => {
  const supportsWorker =
    typeof Worker !== "undefined" && typeof createImageBitmap !== "undefined";

  let worker = null;
  let fallbackModel = null;
  let fallbackTf = null;
  let backend = "unknown";
  let mode = supportsWorker ? "worker" : "main";
  let reqId = 0;
  const pending = new Map();

  const init = async ({ url, isGraphModel = false, dbKey, onProgress }) => {
    if (supportsWorker) {
      try {
        worker = new Worker(
          new URL("../workers/emotion.worker.js", import.meta.url),
          { type: "module" }
        );

        return await new Promise((resolve, reject) => {
          worker.onmessage = (event) => {
            const msg = event.data;
            if (msg.type === "progress") {
              if (onProgress) onProgress(msg.fraction);
            } else if (msg.type === "ready") {
              backend = msg.backend;
              resolve({ backend, mode: "worker" });
            } else if (msg.type === "result") {
              const resolver = pending.get(msg.id);
              if (resolver) {
                pending.delete(msg.id);
                resolver.resolve({
                  scoresList: msg.scoresList,
                  inferMs: msg.inferMs,
                  numTensors: msg.numTensors,
                });
              }
            } else if (msg.type === "error") {
              if (msg.id !== undefined && pending.has(msg.id)) {
                const resolver = pending.get(msg.id);
                pending.delete(msg.id);
                resolver.reject(new Error(msg.message));
              } else {
                reject(new Error(msg.message));
              }
            }
          };

          worker.onerror = (err) => {
            reject(err);
          };

          worker.postMessage({ type: "init", url, isGraphModel, dbKey });
        });
      } catch {
        if (worker) {
          worker.terminate();
          worker = null;
        }
        mode = "main";
      }
    }

    const loaded = await loadModel(url, onProgress, { isGraphModel, dbKey });
    fallbackModel = loaded.model;
    fallbackTf = loaded.tf;
    backend = loaded.backend;
    return { backend, mode: "main" };
  };

  const predictScores = async (video, boxes) => {
    if (!boxes.length) {
      return { scoresList: [], inferMs: 0, numTensors: 0 };
    }

    if (worker && mode === "worker") {
      const bitmap = await createImageBitmap(video);
      const id = ++reqId;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        worker.postMessage({ type: "infer", id, bitmap, boxes }, [bitmap]);
      });
    }

    const t0 = performance.now();
    const scoresList = await predictBatchScoresAsync(fallbackModel, video, boxes);
    const inferMs = performance.now() - t0;
    const numTensors = fallbackTf ? fallbackTf.memory().numTensors : 0;
    return {
      scoresList: scoresList.map((s) => Array.from(s)),
      inferMs,
      numTensors,
    };
  };

  const dispose = () => {
    if (worker) {
      worker.terminate();
      worker = null;
    }
    pending.clear();
  };

  return { init, predictScores, dispose };
};
