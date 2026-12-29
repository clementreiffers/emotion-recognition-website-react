import React, { useCallback, useEffect, useState } from "react";
import { Loading } from "./Loading";
import { GithubLink } from "./GithubLink";

const SwitchCamera = ({ isModelLoaded, loadProgress, setConstraints }) => {
  const [devices, setDevices] = useState([]);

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
      setConstraints({ deviceId: { exact: deviceId } });
    }
  };

  return (
    <div className="info">
      {!isModelLoaded ? <Loading progress={loadProgress} /> : <GithubLink />}
      <div>
        <select
          className="cameraSelector"
          onChange={handleCameraChange}
          aria-label="Select camera"
        >
          {devices.map((device, key) => (
            <option key={device.deviceId || key} value={device.deviceId}>
              {device.label || `Device ${key + 1}`}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SwitchCamera;
