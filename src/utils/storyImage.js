// Instagram Story (1080×1920) backgrounds designed in Canva. The strip is
// placed in the empty middle, away from the top and bottom where Instagram
// draws its own buttons.
import storyMidnight from "../assets/canva/story_midnight.png";
import storyCream from "../assets/canva/story_cream.png";

export const STORY_SIZE = { width: 1080, height: 1920 };
const STRIP_AREA = { x: 90, y: 470, width: 900, height: 1060 };

export const STORY_THEMES = [
  { value: "midnight", label: "Midnight", src: storyMidnight, shadow: "rgba(0, 0, 0, 0.6)" },
  { value: "cream", label: "Cream", src: storyCream, shadow: "rgba(70, 45, 20, 0.35)" },
];

// Light frames look best on the cream story, everything else on midnight
export const storyThemeFor = (templateId) =>
  // light frames sit on the cream story, dark ones on midnight
  /^canva-(cream|frost|booth|snow|mint|candy|ginger|cabin|gingerbread|northpole|peppermint|hollyberry|snowglobe|noel|paper|sage|strawberry|cloud|retro|diary|marble|pop|birthday)-/.test(templateId ?? "") ? "cream" : "midnight";

const cache = new Map();
const loadImage = (src) => {
  if (!cache.has(src)) {
    const promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    promise.catch(() => cache.delete(src));
    cache.set(src, promise);
  }
  return cache.get(src);
};

// Phones only open the share sheet shortly after a tap, so load these early
export const preloadStoryThemes = () => STORY_THEMES.forEach((t) => loadImage(t.src));

/** Draws `strip` (an image or canvas) on the story background and returns a PNG blob. */
export async function buildStoryImage(strip, themeValue) {
  const theme = STORY_THEMES.find((t) => t.value === themeValue) ?? STORY_THEMES[0];
  const background = await loadImage(theme.src);

  const canvas = document.createElement("canvas");
  canvas.width = STORY_SIZE.width;
  canvas.height = STORY_SIZE.height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(background, 0, 0, STORY_SIZE.width, STORY_SIZE.height);

  const fit = Math.min(STRIP_AREA.width / strip.width, STRIP_AREA.height / strip.height);
  const width = Math.round(strip.width * fit);
  const height = Math.round(strip.height * fit);
  const x = Math.round(STRIP_AREA.x + (STRIP_AREA.width - width) / 2);
  const y = Math.round(STRIP_AREA.y + (STRIP_AREA.height - height) / 2);

  ctx.save();
  ctx.shadowColor = theme.shadow;
  ctx.shadowBlur = 48;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = "#000";
  ctx.fillRect(x, y, width, height);
  ctx.restore();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(strip, x, y, width, height);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Export failed"))), "image/png")
  );
}

export const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

/**
 * Tries to open Instagram's story camera on a phone (the image is already
 * saved, so it's one tap away in the gallery). Resolves to false when the app
 * didn't open, e.g. it isn't installed, so the caller can offer instagram.com.
 * Never navigates this tab to the website: that would throw away the strip.
 */
export function openInstagramApp() {
  return new Promise((resolve) => {
    const onHide = () => {
      if (document.visibilityState !== "hidden") return;
      document.removeEventListener("visibilitychange", onHide);
      clearTimeout(timer);
      resolve(true);
    };
    const timer = setTimeout(() => {
      document.removeEventListener("visibilitychange", onHide);
      resolve(false);
    }, 1500);
    document.addEventListener("visibilitychange", onHide);
    window.location.href = "instagram://story-camera";
  });
}
