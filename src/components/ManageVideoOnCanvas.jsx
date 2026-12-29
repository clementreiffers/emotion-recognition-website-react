import React, { useEffect, useRef, useState } from "react";
import "../stylesheet/WebcamModified.css";
import { URL_EMOTION_RECOGNITION_MODEL } from "../Constants/url.constant";
import drawOnCanvas from "../Common/canvas";
import VideoOnCanvas from "./VideoOnCanvas";
import SwitchCamera from "./SwitchCamera";
import { createFaceDetector } from "../Constants/faceDetection.constant";
import { loadModel } from "../Common/tensorflowModel";
import { predictAsync } from "../Common/tensorflowPredictions";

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
  const modelRef = useRef(null);
  const faceDetectorRef = useRef(null);
  const labelsRef = useRef([]);
  const isPredictingRef = useRef(false);
  const lastPredictTimeRef = useRef(0);

  const [isModelSet, setIsModelSet] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [constraints, setConstraints] = useState({ facingMode: "user" });

  useEffect(() => {
    let cancelled = false;

    const initAI = async () => {
      try {
        const [model, faceDetector] = await Promise.all([
          loadModel(URL_EMOTION_RECOGNITION_MODEL, (p) => {
            if (!cancelled) setLoadProgress(p);
          }),
          createFaceDetector(),
        ]);

        if (!cancelled) {
          modelRef.current = model;
          faceDetectorRef.current = faceDetector;
          setIsModelSet(true);
        }
      } catch (err) {
        console.error("Failed to initialize AI models:", err);
      }
    };

    initAI();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    let animationFrameId;

    const render = () => {
      const video = webcamRef.current?.video;
      let detections = [];

      if (video && video.readyState >= 2 && faceDetectorRef.current) {
        const result = faceDetectorRef.current.detectForVideo(
          video,
          performance.now()
        );
        detections = normalizeDetections(result, video);

        const now = performance.now();
        if (
          modelRef.current &&
          detections.length > 0 &&
          !isPredictingRef.current &&
          now - lastPredictTimeRef.current >= PREDICTION_INTERVAL_MS
        ) {
          isPredictingRef.current = true;
          lastPredictTimeRef.current = now;

          Promise.all(
            detections.map((bb) => predictAsync(modelRef.current, video, bb))
          )
            .then((newLabels) => {
              labelsRef.current = newLabels;
            })
            .catch((err) => {
              console.error("Prediction error:", err);
            })
            .finally(() => {
              isPredictingRef.current = false;
            });
        }
      }

      drawOnCanvas(context, video, detections, labelsRef.current);
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div>
      <SwitchCamera
        setConstraints={setConstraints}
        isModelLoaded={isModelSet}
        loadProgress={loadProgress}
      />
      <VideoOnCanvas
        canvasRef={canvasRef}
        webcamRef={webcamRef}
        constraints={constraints}
      />
    </div>
  );
};

export default ManageVideoOnCanvas;
