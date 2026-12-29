import {
  URL_MEDIAPIPE_FACE_MODEL,
  URL_MEDIAPIPE_WASM,
} from "./url.constant";

export const createFaceDetector = async () => {
  const { FaceDetector, FilesetResolver } = await import(
    "@mediapipe/tasks-vision"
  );
  const vision = await FilesetResolver.forVisionTasks(URL_MEDIAPIPE_WASM);
  return FaceDetector.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: URL_MEDIAPIPE_FACE_MODEL,
      delegate: "GPU",
    },
    runningMode: "VIDEO",
    minDetectionConfidence: 0.5,
  });
};
