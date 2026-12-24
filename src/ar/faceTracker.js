// Lazily loads MediaPipe's Face Landmarker (only when a face effect is picked).
// The WASM runtime comes from jsDelivr, pinned to the installed package version;
// the model file is served from /public/models.
const MEDIAPIPE_VERSION = "1.5.0"; // keep in sync with @mediapipe/tasks-vision in package.json
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`;
const MODEL_URL = "/models/face_landmarker.task";

let landmarkerPromise = null;

export function loadFaceLandmarker() {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const { FaceLandmarker, FilesetResolver } = await import("@mediapipe/tasks-vision");
      const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
      const create = (delegate) =>
        FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate },
          runningMode: "VIDEO",
          numFaces: 4,
        });
      try {
        return await create("GPU");
      } catch {
        return create("CPU");
      }
    })().catch((error) => {
      landmarkerPromise = null; // allow a retry next time
      throw error;
    });
  }
  return landmarkerPromise;
}
