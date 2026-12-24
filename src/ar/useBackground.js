import { useEffect, useState } from "react";
import { loadSelfieSegmenter } from "./faceTracker";
import { drawCover, isScene, renderScene } from "./backgrounds";

const MASK_SMOOTHING = 0.6; // weight of the newest mask; lower = steadier edges
const BLUR_STEPS = [24, 6]; // downscale factors; Safari has no ctx.filter blur

const makeCanvas = () => {
  const canvas = document.createElement("canvas");
  return { canvas, ctx: canvas.getContext("2d") };
};
const fit = ({ canvas }, width, height) => {
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
};
const smoothstep = (v) => {
  const t = Math.min(1, Math.max(0, (v - 0.25) / 0.5));
  return t * t * (3 - 2 * t);
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/**
 * Paints the webcam on `canvasRef` with the background behind the person
 * swapped out ("blur", a scene id, or "custom" with `customSrc`). The canvas
 * uses the video's own coordinates, so it lines up with the face effects.
 * Returns "idle" | "loading" | "ready" | "error".
 */
export function useBackground(webcamRef, canvasRef, { id, customSrc, mirroredRef }) {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (id === "none" || (id === "custom" && !customSrc)) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setStatus("idle");
      return;
    }

    let cancelled = false;
    let frame = 0;
    let segmenter = null;
    let customImage = null;
    let lastVideoTime = -1;
    let mask = null; // smoothed person confidence, mask-sized
    let inverted = false;
    let ready = false;
    const maskLayer = makeCanvas();
    const person = makeCanvas();
    const blurLayers = BLUR_STEPS.map(makeCanvas);
    let maskPixels = null;

    setStatus("loading");
    Promise.all([
      loadSelfieSegmenter(),
      id === "custom" ? loadImage(customSrc) : null,
    ])
      .then(([instance, image]) => {
        if (cancelled) return;
        segmenter = instance;
        customImage = image;
      })
      .catch((error) => {
        console.error("Background failed to load:", error);
        if (!cancelled) setStatus("error");
      });

    const readMask = (result) => {
      const masks = result.confidenceMasks;
      if (!masks?.length) return;
      // Two masks = [background, person]; one mask = person
      const source = masks[masks.length - 1];
      const { width, height } = source;
      const values = source.getAsFloat32Array();
      if (!mask || mask.length !== values.length) {
        mask = Float32Array.from(values);
        fit(maskLayer, width, height);
        maskPixels = maskLayer.ctx.createImageData(width, height);
      } else {
        for (let i = 0; i < values.length; i++) {
          mask[i] += (values[i] - mask[i]) * MASK_SMOOTHING;
        }
      }
      // Corners are nearly always background in a selfie; if they read as
      // "person" while the middle doesn't, this model reports the other way round
      const at = (x, y) => mask[Math.floor(y * height) * width + Math.floor(x * width)];
      const corners = (at(0.04, 0.04) + at(0.96, 0.04)) / 2;
      const middle = (at(0.5, 0.6) + at(0.5, 0.85)) / 2;
      if (corners > 0.6 && middle < 0.4) inverted = true;
      else if (corners < 0.4 && middle > 0.6) inverted = false;

      const data = maskPixels.data;
      for (let i = 0; i < mask.length; i++) {
        const v = smoothstep(inverted ? 1 - mask[i] : mask[i]);
        data[i * 4 + 3] = v * 255;
      }
      maskLayer.ctx.putImageData(maskPixels, 0, 0);
    };

    const drawBackdrop = (video, width, height) => {
      if (id === "blur") {
        // Shrink then stretch: a cheap blur that works in every browser
        let from = video;
        blurLayers.forEach((layer, i) => {
          fit(layer, Math.max(8, Math.round(width / BLUR_STEPS[i])), Math.max(6, Math.round(height / BLUR_STEPS[i])));
          layer.ctx.imageSmoothingQuality = "high";
          layer.ctx.drawImage(from, 0, 0, layer.canvas.width, layer.canvas.height);
          from = layer.canvas;
        });
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(from, 0, 0, width, height);
      } else if (id === "custom") {
        // The canvas is shown mirrored, so pre-flip the photo to keep it readable
        drawCover(ctx, customImage, width, height, mirroredRef.current);
      } else if (isScene(id)) {
        ctx.drawImage(renderScene(id, width, height), 0, 0);
      }
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      const video = webcamRef.current?.video;
      if (!segmenter || !video || video.readyState < 2 || !video.videoWidth) return;
      const { videoWidth: width, videoHeight: height } = video;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      if (video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        try {
          segmenter.segmentForVideo(video, performance.now(), readMask);
        } catch (error) {
          console.error(error);
        }
      }
      if (!mask) return;

      // The person: the video, kept only where the mask says "person"
      fit(person, width, height);
      person.ctx.globalCompositeOperation = "source-over";
      person.ctx.clearRect(0, 0, width, height);
      person.ctx.drawImage(video, 0, 0, width, height);
      person.ctx.globalCompositeOperation = "destination-in";
      person.ctx.imageSmoothingQuality = "high";
      person.ctx.drawImage(maskLayer.canvas, 0, 0, width, height);

      drawBackdrop(video, width, height);
      ctx.drawImage(person.canvas, 0, 0);

      if (!ready) {
        ready = true;
        setStatus("ready");
      }
    };
    loop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [id, customSrc, webcamRef, canvasRef, mirroredRef]);

  return status;
}
