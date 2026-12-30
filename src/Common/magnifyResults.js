export const rankEmotions = (emotions, scores) => {
  if (!scores || !scores.length) return [];

  return emotions
    .map((emotion, idx) => {
      const score = Number(scores[idx] ?? 0);
      return {
        id: emotion.id,
        label: emotion.label,
        score,
        percentage: Math.trunc(score * 100),
      };
    })
    .sort((a, b) => b.score - a.score);
};

const magnifyResults = (listOfEmotions) => (predictions) => {
  const ranked = rankEmotions(listOfEmotions, predictions);
  if (!ranked.length) return "";
  return `${ranked[0].label} : ${ranked[0].percentage} %`;
};

export default magnifyResults;
