export const URL_EMOTION_RECOGNITION_MODEL = `${import.meta.env.BASE_URL}models/resnet50js_ferplus_q/model.json`;

export const MODEL_INDEXEDDB_KEY = "indexeddb://emotion-resnet50-ferplus-f16-v3";

export const LEGACY_MODEL_INDEXEDDB_KEYS = [
  "indexeddb://emotion-resnet50-ferplus-v1",
  "indexeddb://emotion-resnet50-ferplus-q-v2",
];

export const URL_MEDIAPIPE_WASM =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm";

export const URL_MEDIAPIPE_FACE_MODEL =
  "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";

export const URL_GITHUB_CODE_SOURCE =
  "https://github.com/clementreiffers/emotion-recognition-website-react";
