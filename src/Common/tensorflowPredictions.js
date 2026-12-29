import { EMOTIONS, NO_MODEL } from "../Constants/emotionRecognizer.constant";
import magnifyResults from "./magnifyResults";
import { extractFaceTensor } from "./tensorflowImages";

const predictAsync = async (model, video, boundingBox) => {
  if (!model) {
    return NO_MODEL;
  }

  const tf = await import("@tensorflow/tfjs");
  const inputTensor = extractFaceTensor(tf, video, boundingBox);
  const outputTensor = model.predict(inputTensor);
  inputTensor.dispose();

  try {
    const scores = await outputTensor.data();
    return magnifyResults(EMOTIONS)(scores);
  } finally {
    outputTensor.dispose();
  }
};

export { predictAsync };
