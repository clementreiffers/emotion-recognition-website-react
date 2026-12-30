import { EMOTIONS, NO_MODEL } from "../Constants/emotionRecognizer.constant";
import magnifyResults from "./magnifyResults";
import { extractFacesBatchTensor } from "./tensorflowImages";

let tfPromise = null;
const getTf = () => {
  if (!tfPromise) {
    tfPromise = import("@tensorflow/tfjs");
  }
  return tfPromise;
};

const predictBatchScoresAsync = async (model, frameSource, boundingBoxes) => {
  if (!model || !boundingBoxes.length) {
    return [];
  }

  const tf = await getTf();
  const inputTensor = extractFacesBatchTensor(tf, frameSource, boundingBoxes);
  const outputTensor = model.predict(inputTensor);
  inputTensor.dispose();

  try {
    const flatScores = await outputTensor.data();
    const numClasses = EMOTIONS.length;
    const results = [];
    for (let i = 0; i < boundingBoxes.length; i++) {
      results.push(
        flatScores.slice(i * numClasses, (i + 1) * numClasses)
      );
    }
    return results;
  } finally {
    outputTensor.dispose();
  }
};

const predictBatchAsync = async (model, frameSource, boundingBoxes) => {
  if (!model) {
    return boundingBoxes.map(() => NO_MODEL);
  }
  const scoresList = await predictBatchScoresAsync(
    model,
    frameSource,
    boundingBoxes
  );
  return scoresList.map((scores) => magnifyResults(EMOTIONS)(scores));
};

export { predictBatchScoresAsync, predictBatchAsync };
