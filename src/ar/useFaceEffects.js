import { useEffect, useState } from "react";
import { loadFaceLandmarker } from "./faceTracker";
import { faceFrame, getArtImage, getEffect } from "./effects";
import { FACE_ART } from "../art/faceArt";

const SMOOTHING = 0.55; // 0 = frozen, 1 = raw (jittery) landmarks

// Exponential smoothing per face so stickers don't jitter
function smoothFaces(list, store) {
  if (list.length !== store.length) store.length = 0;
  return list.map((landmarks, i) => {
    const prev = store[i];
    const next = prev
      ? landmarks.map((p, j) => ({
          x: prev[j].x + (p.x - prev[j].x) * SMOOTHING,
          y: prev[j].y + (p.y - prev[j].y) * SMOOTHING,
        }))
      : landmarks.map((p) => ({ x: p.x, y: p.y }));
    store[i] = next;
    return next;
  });
}

/**
 * Draws the selected effect onto `canvasRef` on every frame, sized to the
 * video's real resolution. Returns "idle" | "loading" | "ready" | "error".
 */
export function useFaceEffects(webcamRef, canvasRef, effectId) {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    Object.keys(FACE_ART).forEach(getArtImage); // warm the image cache
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const effect = getEffect(effectId);

    if (effect.id === "none") {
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
    const state = {};
    const start = performance.now();

    if (effect.needsFace) {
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
      effect.draw(ctx, {
        faces: landmarks.map((lm) => faceFrame(lm, width, height)),
        width,
        height,
        time: (now - start) / 1000,
        state,
      });
    };
    loop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [effectId, webcamRef, canvasRef]);

  return status;
}
