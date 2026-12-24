// Lazily loads MediaPipe's vision tasks (only when an effect or background
// needs them). The WASM runtime comes from jsDelivr, pinned to the installed
// package version; the model files are served from /public/models.
const MEDIAPIPE_VERSION = "1.5.0"; // keep in sync with @mediapipe/tasks-vision in package.json
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`;
const FACE_MODEL_URL = "/models/face_landmarker.task";
const SEGMENTER_MODEL_URL = "/models/selfie_segmenter.tflite";

// Memoizes an async loader; a failed load is forgotten so it can be retried
const once = (load) => {
  let promise = null;
  return () => {
    if (!promise) {
      promise = load().catch((error) => {
        promise = null;
        throw error;
      });
    }
    return promise;
  };
};

const loadVision = once(async () => {
  const vision = await import("@mediapipe/tasks-vision");
  const fileset = await vision.FilesetResolver.forVisionTasks(WASM_URL);
  return { vision, fileset };
});

// GPU is much faster, but some devices refuse it
async function createTask(Task, fileset, modelAssetPath, options) {
  const create = (delegate) =>
    Task.createFromOptions(fileset, {
      baseOptions: { modelAssetPath, delegate },
      runningMode: "VIDEO",
      ...options,
    });
  try {
    return await create("GPU");
  } catch {
    return create("CPU");
  }
}

export const loadFaceLandmarker = once(async () => {
  const { vision, fileset } = await loadVision();
  // Everyone in the shot gets the effects: up to 6 faces, and a lower bar so
  // people further back or turned a little are still picked up
  return createTask(vision.FaceLandmarker, fileset, FACE_MODEL_URL, {
    numFaces: 6,
    minFaceDetectionConfidence: 0.35,
    minFacePresenceConfidence: 0.35,
    minTrackingConfidence: 0.35,
  });
});

// Person vs. background mask, used for the camera backgrounds
export const loadSelfieSegmenter = once(async () => {
  const { vision, fileset } = await loadVision();
  return createTask(vision.ImageSegmenter, fileset, SEGMENTER_MODEL_URL, {
    outputConfidenceMasks: true,
    outputCategoryMask: false,
  });
});
