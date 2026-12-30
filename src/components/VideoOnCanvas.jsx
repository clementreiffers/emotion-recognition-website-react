import React from "react";
import Webcam from "react-webcam";

const VideoOnCanvas = ({
  canvasRef,
  webcamRef,
  constraints,
  onVideoMetadata,
}) => (
  <div>
    <Webcam
      audio={false}
      width={640}
      height={480}
      mirrored={false}
      ref={webcamRef}
      videoConstraints={constraints}
      onLoadedMetadata={onVideoMetadata}
      className="webcam-video"
    />
    <canvas
      ref={canvasRef}
      width={640}
      height={480}
      className="canvas"
    />
  </div>
);

export default VideoOnCanvas;
