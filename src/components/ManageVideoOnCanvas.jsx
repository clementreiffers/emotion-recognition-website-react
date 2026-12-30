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
  const [tracks, setTracks] = useState([]);
  const [primaryFaceId, setPrimaryFaceId] = useState(null);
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

    let animationFrameId;
    let lastPredictTime = 0;

    const loop = () => {
      const video = webcamRef.current?.video;
      const now = performance.now();

      if (
        video &&
        video.readyState >= 2 &&
        faceDetectorRef.current &&
        video.currentTime !== lastVideoTimeRef.current
      ) {
        lastVideoTimeRef.current = video.currentTime;

        const t0 = performance.now();
        const result = faceDetectorRef.current.detectForVideo(video, now);
        const detectMs = performance.now() - t0;

        const rawDetections = normalizeDetections(result, video);
        const confirmedTracks = trackerRef.current.updateDetections(
          rawDetections,
          now
        );

        setTracks(confirmedTracks);
        setPrimaryFaceId(trackerRef.current.getPrimaryId());

        if (isDebug) {
          setDebugStats((prev) => ({
            ...prev,
            detectMs: Number(detectMs.toFixed(1)),
          }));
        }

        if (
          confirmedTracks.length > 0 &&
          engineRef.current &&
          !isPredictingRef.current &&
          now - lastPredictTime >= INFERENCE_INTERVAL_MS
        ) {
          isPredictingRef.current = true;
          lastPredictTime = now;
          const trackIds = confirmedTracks.map((t) => t.id);
          const boxes = confirmedTracks.map((t) => t.box);

          engineRef.current
            .predictScores(video, boxes)
            .then(({ scoresList, inferMs, numTensors }) => {
              const scoresById = {};
              for (let i = 0; i < trackIds.length && i < scoresList.length; i++) {
                scoresById[trackIds[i]] = scoresList[i];
              }
              trackerRef.current.updateScoresById(scoresById);
              setTracks(trackerRef.current.getTracks());

              if (isDebug) {
                setDebugStats((prev) => ({
                  ...prev,
                  inferMs: Number(inferMs.toFixed(1)),
                  numTensors,
                }));
              }
            })
            .catch((err) => {
              console.error("Prediction error:", err);
            })
            .finally(() => {
              isPredictingRef.current = false;
            });
        }
      }

      animationFrameId = window.requestAnimationFrame(loop);
    };

    animationFrameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(animationFrameId);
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
            tracks={tracks}
            primaryFaceId={primaryFaceId}
          />

          <EmotionBreakdown tracks={tracks} isModelLoaded={isModelSet} />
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
