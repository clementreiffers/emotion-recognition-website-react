import React from "react";
import Webcam from "react-webcam";

const VideoOnCanvas = ({ canvasRef, webcamRef, constraints }) => (
  <div>
    <canvas
      ref={canvasRef}
      width={1280}
      height={720}
      style={{ objectFit: "cover" }}
      className="canvas"
    />
    <Webcam
      audio={false}
      width={1280}
      height={720}
      mirrored={false}
      ref={webcamRef}
      videoConstraints={constraints}
      style={{ display: "none" }}
    />
  </div>
);

export default VideoOnCanvas;
