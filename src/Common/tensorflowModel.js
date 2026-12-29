import { MODEL_INDEXEDDB_KEY } from "../Constants/url.constant";

const initBestBackend = async (tf) => {
  try {
    await import("@tensorflow/tfjs-backend-webgpu");
    await tf.setBackend("webgpu");
    await tf.ready();
    return;
  } catch {
    // Fallback to webgl
  }

  try {
    await tf.setBackend("webgl");
    await tf.ready();
  } catch {
    await tf.setBackend("cpu");
    await tf.ready();
  }
};

const warmupModel = async (tf, model) => {
  const dummyInput = tf.zeros([1, 80, 80, 3]);
  const warmupResult = model.predict(dummyInput);
  await warmupResult.data();
  warmupResult.dispose();
  dummyInput.dispose();
};

const loadModel = async (url, onProgress) => {
  const tf = await import("@tensorflow/tfjs");
  await initBestBackend(tf);

  let model = null;
  try {
    model = await tf.loadLayersModel(MODEL_INDEXEDDB_KEY);
    if (onProgress) onProgress(1);
  } catch {
    model = await tf.loadLayersModel(url, {
      onProgress: (fraction) => {
        if (onProgress) onProgress(fraction);
      },
    });
    try {
      await model.save(MODEL_INDEXEDDB_KEY);
    } catch {
      // IndexedDB can be unavailable in private mode or quota exceeded
    }
  }

  await warmupModel(tf, model);
  return model;
};

export { loadModel };
