export const projectBoxToViewport = (
  box,
  { videoWidth, videoHeight, containerWidth, containerHeight, isMirrored = false }
) => {
  if (!videoWidth || !videoHeight || !containerWidth || !containerHeight) {
    return null;
  }

  const videoAspect = videoWidth / videoHeight;
  const containerAspect = containerWidth / containerHeight;

  let renderedWidth;
  let renderedHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (videoAspect > containerAspect) {
    renderedHeight = containerHeight;
    renderedWidth = containerHeight * videoAspect;
    offsetX = (renderedWidth - containerWidth) / 2;
  } else {
    renderedWidth = containerWidth;
    renderedHeight = containerWidth / videoAspect;
    offsetY = (renderedHeight - containerHeight) / 2;
  }

  const xMin = isMirrored ? 1 - box.xMax : box.xMin;
  const xMax = isMirrored ? 1 - box.xMin : box.xMax;

  return {
    left: xMin * renderedWidth - offsetX,
    top: box.yMin * renderedHeight - offsetY,
    width: (xMax - xMin) * renderedWidth,
    height: (box.yMax - box.yMin) * renderedHeight,
  };
};
