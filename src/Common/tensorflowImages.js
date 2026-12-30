import { RESIZE_SHAPE } from "../Constants/emotionRecognizer.constant";

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const CROP_MARGIN = 0.1;

const expandBox = (bb) => {
  const w = bb.xMax - bb.xMin;
  const h = bb.yMax - bb.yMin;
  const padX = w * CROP_MARGIN;
  const padY = h * CROP_MARGIN;
  return [
    clamp(bb.yMin - padY, 0, 1),
    clamp(bb.xMin - padX, 0, 1),
    clamp(bb.yMax + padY, 0, 1),
    clamp(bb.xMax + padX, 0, 1),
  ];
};

const extractFacesBatchTensor = (tf, frameSource, boundingBoxes) => {
  return tf.tidy(() => {
    const frameTensor = tf.browser.fromPixels(frameSource).toFloat();
    const batched = frameTensor.expandDims(0);
    const boxes = boundingBoxes.map(expandBox);
    const boxIndices = new Array(boxes.length).fill(0);

    return tf.image.cropAndResize(batched, boxes, boxIndices, RESIZE_SHAPE);
  });
};

export { extractFacesBatchTensor };
