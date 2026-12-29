const magnifyResults = (listOfEmotions) => (predictions) => {
  let bestIndex = 0;
  let bestScore = -1;

  for (let i = 0; i < predictions.length; i++) {
    if (predictions[i] > bestScore) {
      bestScore = predictions[i];
      bestIndex = i;
    }
  }

  const percentage = Math.trunc(bestScore * 100);
  return `${listOfEmotions[bestIndex]}${percentage} %`;
};

export default magnifyResults;
