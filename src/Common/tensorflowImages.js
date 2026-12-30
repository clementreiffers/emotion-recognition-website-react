import { RESIZE_SHAPE } from "../Constants/emotionRecognizer.constant";

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const extractFacesBatchTensor = (tf, frameSource, boundingBoxes) => {
  return tf.tidy(() => {
    const frameTensor = tf.browser.fromPixels(frameSource).toFloat();
    const batched = frameTensor.expandDims(0);
    const boxes = boundingBoxes.map((bb) => [
      clamp(bb.yMin, 0, 1),
      clamp(bb.xMin, 0, 1),
      clamp(bb.yMax, 0, 1),
      clamp(bb.xMax, 0, 1),
    ]);
    const boxIndices = new Array(boxes.length).fill(0);

    return tf.image.cropAndResize(batched, boxes, boxIndices, RESIZE_SHAPE);
  });
};

export { extractFacesBatchTensor };
