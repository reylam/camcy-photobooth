// Shared photo filters. The same CSS filter string is used for the live camera
// preview (inline style) and baked into the photo on a canvas for the final
// strip, so what you see is what you download.
export const FILTERS = [
  { name: "none", label: "Normal", css: "none" },
  { name: "bw", label: "Black & White", css: "grayscale(1)" },
  {
    name: "vintage",
    label: "Vintage",
    css: "brightness(0.95) contrast(0.9) sepia(0.3) saturate(0.7) hue-rotate(10deg)",
  },
  {
    name: "old-photo",
    label: "Old Photo",
    css: "sepia(0.6) contrast(1.1) brightness(0.9) saturate(0.8)",
  },
  {
    name: "amber",
    label: "Amber",
    css: "sepia(0.6) saturate(2) hue-rotate(10deg) brightness(0.9)",
  },
  {
    name: "nocturne",
    label: "Nocturne",
    css: "brightness(0.8) contrast(1.2) saturate(0.8) hue-rotate(10deg)",
  },
  {
    name: "mossy",
    label: "Mossy",
    css: "brightness(0.9) contrast(1.1) saturate(1.2) hue-rotate(70deg)",
  },
  {
    name: "dust",
    label: "Dust",
    css: "brightness(0.95) contrast(0.9) saturate(0.9)",
  },
  {
    name: "soft",
    label: "Soft",
    css: "brightness(1.05) contrast(0.9) saturate(0.9) blur(1px)",
  },
  {
    name: "instax",
    label: "Instax",
    css: "brightness(1.05) contrast(0.95) saturate(1.1) hue-rotate(350deg)",
  },
  {
    name: "dv",
    label: "DV",
    css: "brightness(1.25) contrast(0.8) saturate(0.8) sepia(0.6)",
  },
  {
    name: "dv-soft",
    label: "DV Soft",
    css: "brightness(1.1) contrast(0.9) saturate(0.8) sepia(1) blur(2px)",
  },
  {
    name: "retro-warm",
    label: "Retro Warm",
    css: "contrast(0.85) saturate(0.7) sepia(0.15) hue-rotate(6deg)",
  },
  {
    name: "candy-bright",
    label: "Candy Bright",
    css: "brightness(1.1) contrast(1.05) saturate(1.6) hue-rotate(330deg)",
  },
];

export const getFilterCss = (name) =>
  FILTERS.find((f) => f.name === name)?.css ?? "none";

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/**
 * Loads an image and returns a canvas with the filter baked in.
 * Falls back to the plain image when the browser has no canvas filter support.
 * Resolves to null if the image can't be loaded.
 */
export async function loadFilteredImage(src, filterName) {
  let img;
  try {
    img = await loadImage(src);
  } catch {
    console.error("Failed to load image:", src);
    return null;
  }

  const css = getFilterCss(filterName);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (css === "none" || !ctx || !("filter" in ctx)) return img;

  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  ctx.filter = css;
  ctx.drawImage(img, 0, 0);
  return canvas;
}
