import { useEffect, useState } from "react";
import { loadFaceLandmarker } from "./faceTracker";
import { effectsToDraw, faceFrame, getArtImage } from "./effects";
import { FACE_ART } from "../art/faceArt";

const SMOOTHING = 0.55; // 0 = frozen, 1 = raw (jittery) landmarks

const NOSE_TIP = 1;
const MATCH_DISTANCE = 0.12; // max nose movement between frames, in video widths

// Exponential smoothing per face so stickers don't jitter. MediaPipe doesn't
// keep faces in a stable order, so each face is matched to the closest face
// from the last frame; otherwise a hat would slide between two people.
function smoothFaces(list, store) {
  const previous = [...store];
  const used = new Set();
  const next = list.map((landmarks) => {
    const nose = landmarks[NOSE_TIP];
    let best = -1;
    let bestDistance = MATCH_DISTANCE;
    previous.forEach((prev, i) => {
      if (used.has(i)) return;
      const d = Math.hypot(prev[NOSE_TIP].x - nose.x, prev[NOSE_TIP].y - nose.y);
      if (d < bestDistance) {
        best = i;
        bestDistance = d;
      }
    });
    if (best < 0) return landmarks.map((p) => ({ x: p.x, y: p.y }));
    used.add(best);
    const prev = previous[best];
    return landmarks.map((p, j) => ({
      x: prev[j].x + (p.x - prev[j].x) * SMOOTHING,
      y: prev[j].y + (p.y - prev[j].y) * SMOOTHING,
    }));
  });
  store.length = 0;
  store.push(...next);
  return next;
}

/**
 * Draws the active effects (an array of ids) onto `canvasRef` on every frame,
 * sized to the video's real resolution. Returns "idle" | "loading" | "ready" | "error".
 */
export function useFaceEffects(webcamRef, canvasRef, effectIds) {
  const [status, setStatus] = useState("idle");
  // A stable key so a new array with the same ids doesn't restart the loop
  const key = effectIds.join(",");

  useEffect(() => {
    Object.keys(FACE_ART).forEach(getArtImage); // warm the image cache
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const effects = effectsToDraw(key ? key.split(",") : []);

    if (!effects.length) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setStatus("idle");
      return;
    }

    let cancelled = false;
    let frame = 0;
    let landmarker = null;
    let lastVideoTime = -1;
    let landmarks = [];
    const smoothStore = [];
    const states = effects.map(() => ({})); // per-effect memory (e.g. animations)
    const start = performance.now();

    if (effects.some((effect) => effect.needsFace)) {
      setStatus("loading");
      loadFaceLandmarker()
        .then((instance) => {
          if (cancelled) return;
          landmarker = instance;
          setStatus("ready");
        })
        .catch((error) => {
          console.error("Face tracking failed to load:", error);
          if (!cancelled) setStatus("error");
        });
    } else {
      setStatus("ready");
    }

    const loop = () => {
      frame = requestAnimationFrame(loop);
      const video = webcamRef.current?.video;
      if (!video || video.readyState < 2 || !video.videoWidth) return;

      const { videoWidth: width, videoHeight: height } = video;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const now = performance.now();
      if (landmarker && video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        try {
          const result = landmarker.detectForVideo(video, now);
          landmarks = smoothFaces(result.faceLandmarks ?? [], smoothStore);
        } catch (error) {
          console.error(error);
        }
      }

      ctx.clearRect(0, 0, width, height);
      const faces = landmarks.map((lm) => faceFrame(lm, width, height));
      const time = (now - start) / 1000;
      effects.forEach((effect, i) =>
        effect.draw(ctx, { faces, width, height, time, state: states[i] })
      );
    };
    loop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [key, webcamRef, canvasRef]);

  return status;
}
