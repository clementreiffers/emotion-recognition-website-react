import React, { useCallback, useEffect, useRef, useState } from "react";
import "../stylesheet/WebcamModified.css";
import {
  MODEL_INDEXEDDB_KEY,
  URL_EMOTION_RECOGNITION_MODEL,
} from "../Constants/url.constant";
import drawOnCanvas from "../Common/canvas";
import VideoOnCanvas from "./VideoOnCanvas";
import SwitchCamera from "./SwitchCamera";
import { createFaceDetector } from "../Constants/faceDetection.constant";
import { createEmotionEngine } from "../Common/emotionWorkerClient";
import { createTracker } from "../Common/smoothing";

const PREDICTION_INTERVAL_MS = 150;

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
  const canvasRef = useRef(null);
  const webcamRef = useRef(null);
  const engineRef = useRef(null);
  const faceDetectorRef = useRef(null);
  const trackerRef = useRef(createTracker());
  const detectionsRef = useRef([]);
  const isPredictingRef = useRef(false);
  const lastPredictTimeRef = useRef(0);
  const lastVideoTimeRef = useRef(-1);

  const [isModelSet, setIsModelSet] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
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
    fps: 0,
    detectMs: 0,
    inferMs: 0,
    numTensors: 0,
  });

  const handleVideoMetadata = useCallback(() => {
    const video = webcamRef.current?.video;
    const canvas = canvasRef.current;
    if (video && canvas && video.videoWidth && video.videoHeight) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    }
  }, []);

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
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    let animationFrameId;
    let frameCount = 0;
    let fpsWindowStart = performance.now();
    let lastDetectMs = 0;
    let lastInferMs = 0;
    let lastTensors = 0;

    const render = () => {
      const video = webcamRef.current?.video;
      const now = performance.now();

      if (video && video.readyState >= 2 && faceDetectorRef.current) {
        if (video.currentTime !== lastVideoTimeRef.current) {
          lastVideoTimeRef.current = video.currentTime;
          const t0 = performance.now();
          const result = faceDetectorRef.current.detectForVideo(video, now);
          lastDetectMs = performance.now() - t0;
          const rawDetections = normalizeDetections(result, video);
          detectionsRef.current = trackerRef.current.updateDetections(
            rawDetections,
            now
          );
        }

        const detections = detectionsRef.current;
        if (
          engineRef.current &&
          isModelSet &&
          detections.length > 0 &&
          !isPredictingRef.current &&
          now - lastPredictTimeRef.current >= PREDICTION_INTERVAL_MS
        ) {
          isPredictingRef.current = true;
          lastPredictTimeRef.current = now;

          engineRef.current
            .predictScores(video, detections)
            .then(({ scoresList, inferMs, numTensors }) => {
              lastInferMs = inferMs;
              lastTensors = numTensors;
              trackerRef.current.updateScores(scoresList);
            })
            .catch((err) => {
              console.error("Prediction error:", err);
            })
            .finally(() => {
              isPredictingRef.current = false;
            });
        }
      }

      drawOnCanvas(
        context,
        detectionsRef.current,
        trackerRef.current.getLabels()
      );

      if (isDebug) {
        frameCount++;
        if (now - fpsWindowStart >= 500) {
          const fps = Math.round((frameCount * 1000) / (now - fpsWindowStart));
          frameCount = 0;
          fpsWindowStart = now;
          setDebugStats((prev) => ({
            ...prev,
            fps,
            detectMs: Number(lastDetectMs.toFixed(1)),
            inferMs: Number(lastInferMs.toFixed(1)),
            numTensors: lastTensors,
          }));
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isModelSet, isDebug]);

  return (
    <div>
      <SwitchCamera
        setConstraints={setConstraints}
        isModelLoaded={isModelSet}
        loadProgress={loadProgress}
      />
      {isDebug && (
        <div
          style={{
            position: "fixed",
            bottom: 8,
            left: 8,
            zIndex: 3,
            background: "rgba(0,0,0,0.75)",
            color: "#0f0",
            fontFamily: "monospace",
            fontSize: "12px",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        >
          backend: {debugStats.backend} | mode: {debugStats.mode} | fps:{" "}
          {debugStats.fps} | detect: {debugStats.detectMs}ms | infer:{" "}
          {debugStats.inferMs}ms | tensors: {debugStats.numTensors}
        </div>
      )}
      <VideoOnCanvas
        canvasRef={canvasRef}
        webcamRef={webcamRef}
        constraints={constraints}
        onVideoMetadata={handleVideoMetadata}
      />
    </div>
  );
};

export default ManageVideoOnCanvas;
