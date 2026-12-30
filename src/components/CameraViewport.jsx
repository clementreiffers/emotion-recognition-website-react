import React, { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import FaceOverlay from "./FaceOverlay";

const CameraViewport = ({
  webcamRef,
  constraints,
  setConstraints,
  isModelLoaded,
  loadProgress,
  tracks,
  primaryFaceId,
}) => {
  const viewportRef = useRef(null);
  const [devices, setDevices] = useState([]);
  const [isMirrored, setIsMirrored] = useState(true);
  const [cameraError, setCameraError] = useState(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [videoSize, setVideoSize] = useState({ width: 640, height: 480 });

  const faceCount = tracks?.length || 0;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;

    const updateSize = () => {
      setViewportSize({ width: el.clientWidth, height: el.clientHeight });
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleVideoMetadata = () => {
    const video = webcamRef.current?.video;
    if (video?.videoWidth && video?.videoHeight) {
      setVideoSize({ width: video.videoWidth, height: video.videoHeight });
    }
  };

  const handleDevices = useCallback((mediaDevices) => {
    setDevices(mediaDevices.filter(({ kind }) => kind === "videoinput"));
  }, []);

  useEffect(() => {
    if (navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices.enumerateDevices().then(handleDevices);
    }
  }, [handleDevices]);

  const handleCameraChange = (event) => {
    const deviceId = event.target.value;
    if (deviceId) {
      setCameraError(null);
      setConstraints((prev) => ({
        ...prev,
        facingMode: undefined,
        deviceId: { exact: deviceId },
      }));
    }
  };

  const percent = Math.round(loadProgress * 100);
  let statusText = "Loading model";
  if (!isModelLoaded) {
    statusText = percent > 0 ? `Loading ${percent}%` : "Loading model";
  } else if (faceCount > 0) {
    statusText = faceCount > 1 ? `Face locked (${faceCount})` : "Face locked";
  } else {
    statusText = "Ready — no face";
  }

  const dotClass = !isModelLoaded
    ? "status-dot"
    : faceCount > 0
      ? "status-dot is-live"
      : "status-dot is-ready";

  return (
    <section className="camera-card" aria-label="Camera feed">
      <div className="camera-toolbar">
        <div className="status-pill">
          <span className={dotClass} aria-hidden="true" />
          <span>{statusText}</span>
        </div>

        <div className="camera-controls">
          <button
            type="button"
            className={`control-btn ${isMirrored ? "is-active" : ""}`}
            onClick={() => setIsMirrored((m) => !m)}
            aria-pressed={isMirrored}
          >
            Mirror
          </button>
          <select
            className="control-select"
            onChange={handleCameraChange}
            aria-label="Select camera"
          >
            {devices.map((device, key) => (
              <option key={device.deviceId || key} value={device.deviceId}>
                {device.label || `Camera ${key + 1}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!isModelLoaded && (
        <div className="load-track" aria-hidden="true">
          <div
            className="load-bar"
            style={{ transform: `scaleX(${Math.max(0.04, loadProgress)})` }}
          />
        </div>
      )}

      <div className="camera-viewport" ref={viewportRef}>
        {cameraError ? (
          <div className="camera-error">
            <strong>Camera unavailable</strong>
            <span>{cameraError}</span>
          </div>
        ) : (
          <>
            <Webcam
              audio={false}
              width={640}
              height={480}
              mirrored={false}
              ref={webcamRef}
              videoConstraints={constraints}
              onLoadedMetadata={handleVideoMetadata}
              onUserMediaError={(err) =>
                setCameraError(err?.message || "Permission denied or no camera")
              }
              className={`camera-video ${isMirrored ? "is-mirrored" : ""}`}
            />
            <FaceOverlay
              tracks={tracks}
              primaryFaceId={primaryFaceId}
              viewportSize={viewportSize}
              videoSize={videoSize}
              isMirrored={isMirrored}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default CameraViewport;
