import React, { useEffect, useRef, useState } from "react";
import {
  MODEL_INDEXEDDB_KEY,
  URL_EMOTION_RECOGNITION_MODEL,
} from "../Constants/url.constant";
import { createFaceDetector } from "../Constants/faceDetection.constant";
import { createEmotionEngine } from "../Common/emotionWorkerClient";
import { createTracker } from "../Common/smoothing";
import Header from "./Header";
import CameraViewport from "./CameraViewport";
import EmotionBreakdown from "./EmotionBreakdown";

const INFERENCE_INTERVAL_MS = 150;

const normalizeDetections = (result, video) => {
  if (!result?.detections?.length || !video.videoWidth || !video.videoHeight) {
    return [];
  }
  return result.detections
    .map((d) => {
      const box = d.boundingBox;
      if (!box) return null;
      return {
        xMin: box.originX / video.videoWidth,
        yMin: box.originY / video.videoHeight,
        xMax: (box.originX + box.width) / video.videoWidth,
        yMax: (box.originY + box.height) / video.videoHeight,
      };
    })
    .filter(Boolean);
};

const ManageVideoOnCanvas = () => {
  const webcamRef = useRef(null);
  const engineRef = useRef(null);
  const faceDetectorRef = useRef(null);
  const trackerRef = useRef(createTracker());
  const isPredictingRef = useRef(false);
  const lastVideoTimeRef = useRef(-1);

  const [isModelSet, setIsModelSet] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [faceCount, setFaceCount] = useState(0);
  const [breakdown, setBreakdown] = useState([]);
  const [constraints, setConstraints] = useState({
    width: { ideal: 640 },
    height: { ideal: 480 },
    facingMode: "user",
  });

  const isDebug =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("debug") === "1";

  const [debugStats, setDebugStats] = useState({
    backend: "-",
    mode: "-",
    detectMs: 0,
    inferMs: 0,
    numTensors: 0,
  });

  useEffect(() => {
    let cancelled = false;
    const engine = createEmotionEngine();
    engineRef.current = engine;

    const initAI = async () => {
      try {
        const [engineInfo, faceDetector] = await Promise.all([
          engine.init({
            url: URL_EMOTION_RECOGNITION_MODEL,
            isGraphModel: false,
            dbKey: MODEL_INDEXEDDB_KEY,
            onProgress: (p) => {
              if (!cancelled) setLoadProgress(p);
            },
          }),
          createFaceDetector(),
        ]);

        if (!cancelled) {
          faceDetectorRef.current = faceDetector;
          setIsModelSet(true);
          if (isDebug) {
            setDebugStats((prev) => ({
              ...prev,
              backend: engineInfo.backend,
              mode: engineInfo.mode,
            }));
          }
        }
      } catch (err) {
        console.error("Failed to initialize AI models:", err);
      }
    };

    initAI();

    return () => {
      cancelled = true;
      engine.dispose();
    };
  }, [isDebug]);

  useEffect(() => {
    if (!isModelSet) return undefined;

    const tick = async () => {
      const video = webcamRef.current?.video;
      if (
        !video ||
        video.readyState < 2 ||
        !faceDetectorRef.current ||
        !engineRef.current ||
        isPredictingRef.current
      ) {
        return;
      }

      if (video.currentTime === lastVideoTimeRef.current) {
        return;
      }
      lastVideoTimeRef.current = video.currentTime;

      const now = performance.now();
      const t0 = now;
      const result = faceDetectorRef.current.detectForVideo(video, now);
      const detectMs = performance.now() - t0;

      const rawDetections = normalizeDetections(result, video);
      const trackedBoxes = trackerRef.current.updateDetections(
        rawDetections,
        now
      );
      const count = trackerRef.current.getFaceCount();
      setFaceCount(count);

      if (!trackedBoxes.length) {
        setBreakdown([]);
        if (isDebug) {
          setDebugStats((prev) => ({
            ...prev,
            detectMs: Number(detectMs.toFixed(1)),
          }));
        }
        return;
      }

      isPredictingRef.current = true;
      try {
        const { scoresList, inferMs, numTensors } =
          await engineRef.current.predictScores(video, trackedBoxes);
        trackerRef.current.updateScores(scoresList);
        setBreakdown([...trackerRef.current.getPrimaryBreakdown()]);

        if (isDebug) {
          setDebugStats((prev) => ({
            ...prev,
            detectMs: Number(detectMs.toFixed(1)),
            inferMs: Number(inferMs.toFixed(1)),
            numTensors,
          }));
        }
      } catch (err) {
        console.error("Prediction error:", err);
      } finally {
        isPredictingRef.current = false;
      }
    };

    const intervalId = window.setInterval(tick, INFERENCE_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [isModelSet, isDebug]);

  return (
    <main className="app-shell">
      <div className="app-container">
        <Header />

        <div className="workspace-grid">
          <CameraViewport
            webcamRef={webcamRef}
            constraints={constraints}
            setConstraints={setConstraints}
            isModelLoaded={isModelSet}
            loadProgress={loadProgress}
            faceCount={faceCount}
          />

          <EmotionBreakdown breakdown={breakdown} isModelLoaded={isModelSet} />
        </div>

        {isDebug && (
          <aside className="debug-hud" aria-label="Performance diagnostics">
            <span>backend: {debugStats.backend}</span>
            <span>mode: {debugStats.mode}</span>
            <span>detect: {debugStats.detectMs}ms</span>
            <span>infer: {debugStats.inferMs}ms</span>
            <span>tensors: {debugStats.numTensors}</span>
          </aside>
        )}
      </div>
    </main>
  );
};

export default ManageVideoOnCanvas;
