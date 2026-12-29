import { RESIZE_SHAPE } from "../Constants/emotionRecognizer.constant";

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const extractFaceTensor = (tf, video, boundingBox) => {
  return tf.tidy(() => {
    const videoTensor = tf.browser.fromPixels(video).toFloat();
    const y1 = clamp(boundingBox.yMin, 0, 1);
    const x1 = clamp(boundingBox.xMin, 0, 1);
    const y2 = clamp(boundingBox.yMax, 0, 1);
    const x2 = clamp(boundingBox.xMax, 0, 1);

    const batched = videoTensor.expandDims(0);
    return tf.image.cropAndResize(
      batched,
      [[y1, x1, y2, x2]],
      [0],
      RESIZE_SHAPE
    );
  });
};

export { extractFaceTensor };
