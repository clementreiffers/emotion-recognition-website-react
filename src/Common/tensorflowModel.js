import {
  LEGACY_MODEL_INDEXEDDB_KEYS,
  MODEL_INDEXEDDB_KEY,
} from "../Constants/url.constant";

const TFJS_WASM_CDN =
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-backend-wasm@4.22.0/dist/";

const initBestBackend = async (tf) => {
  try {
    await import("@tensorflow/tfjs-backend-webgpu");
    await tf.setBackend("webgpu");
    await tf.ready();
    return tf.getBackend();
  } catch {
    // Fallback to webgl
  }

  try {
    tf.env().set("WEBGL_PACK", true);
    await tf.setBackend("webgl");
    await tf.ready();
    return tf.getBackend();
  } catch {
    // Fallback to wasm
  }

  try {
    const wasm = await import("@tensorflow/tfjs-backend-wasm");
    wasm.setWasmPaths(TFJS_WASM_CDN);
    await tf.setBackend("wasm");
    await tf.ready();
    return tf.getBackend();
  } catch {
    await tf.setBackend("cpu");
    await tf.ready();
    return tf.getBackend();
  }
};

const warmupModel = async (tf, model) => {
  const dummyInput = tf.zeros([1, 80, 80, 3]);
  const warmupResult = model.predict(dummyInput);
  await warmupResult.data();
  warmupResult.dispose();
  dummyInput.dispose();
};

const loadModel = async (url, onProgress, options = {}) => {
  const tf = await import("@tensorflow/tfjs");
  const backend = await initBestBackend(tf);
  const { isGraphModel = false, dbKey = MODEL_INDEXEDDB_KEY } = options;

  const loader = isGraphModel ? tf.loadGraphModel : tf.loadLayersModel;
  let model = null;

  try {
    model = await loader(dbKey);
    if (onProgress) onProgress(1);
  } catch {
    model = await loader(url, {
      onProgress: (fraction) => {
        if (onProgress) onProgress(fraction);
      },
    });
    try {
      await model.save(MODEL_INDEXEDDB_KEY);
      for (const oldKey of LEGACY_MODEL_INDEXEDDB_KEYS) {
        tf.io.removeModel(oldKey).catch(() => {});
      }
    } catch {
      // IndexedDB can be unavailable in private mode or quota exceeded
    }
  }

  await warmupModel(tf, model);
  return { model, tf, backend };
};

export { loadModel };
