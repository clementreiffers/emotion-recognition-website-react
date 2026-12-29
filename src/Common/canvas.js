import {
  EMOTION_PANEL_BG_COLOR,
  EMOTION_PANEL_COLOR,
  SIZE_EMOTION_PANEL,
} from "../Constants/canvas.constant";

const _getRectDim = (boundingBox, context) => {
  const x = boundingBox.xMin * context.canvas.width;
  const y = boundingBox.yMin * context.canvas.height;
  const width = (boundingBox.xMax - boundingBox.xMin) * context.canvas.width;
  const height = (boundingBox.yMax - boundingBox.yMin) * context.canvas.height;
  return { x, y, width, height };
};

const _drawRect = (context, { x, y, width, height }) => {
  context.beginPath();
  context.lineWidth = 2;
  context.strokeStyle = "red";
  context.rect(x, y, width, height);
  context.stroke();
};

const _drawLabel = (context, text, { x, y, width }) => {
  if (!text) return;
  const panelY = Math.max(0, y - SIZE_EMOTION_PANEL);
  context.fillStyle = EMOTION_PANEL_BG_COLOR;
  context.fillRect(x, panelY, width, SIZE_EMOTION_PANEL);

  context.font = `${Math.round(SIZE_EMOTION_PANEL * 0.6)}px sans-serif`;
  context.fillStyle = EMOTION_PANEL_COLOR;
  context.fillText(text, x + 8, panelY + SIZE_EMOTION_PANEL * 0.7, width - 16);
};

const drawOnCanvas = (context, video, detections, labels) => {
  if (!video || video.readyState < 2) return;

  const { width, height } = context.canvas;
  context.clearRect(0, 0, width, height);
  context.drawImage(video, 0, 0, width, height);

  for (let i = 0; i < detections.length; i++) {
    const bb = detections[i];
    const rect = _getRectDim(bb, context);
    _drawRect(context, rect);
    _drawLabel(context, labels[i] || "", rect);
  }
};

export default drawOnCanvas;
