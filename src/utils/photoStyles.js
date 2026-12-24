// "Photo style": how the photos sit on the strip. Frames made in Canva have
// their photo mats baked into the artwork, so every style draws its own card
// that fully covers the baked mat (`cover`, per side) before placing the photo.
// All geometry is relative to the slot centre so the card can be rotated.

export const PHOTO_STYLES = [
  { value: "original", label: "Original" },
  { value: "polaroid", label: "Polaroid" },
  { value: "scrapbook", label: "Scrapbook" },
  { value: "arch", label: "Arch" },
  { value: "stitched", label: "Stitched" },
];

const POLAROID_TILT = [-3, 2.5, -2, 3.2];
const SCRAPBOOK_TILT = [-1.6, 1.3, -1.1, 1.7];
const TAPE_COLORS = ["#f2b5a7", "#a8d5c2", "#f7d97a", "#b8c5f2"];

// How far a rotated copy of the card must grow to still cover the original
const tiltMargin = (deg, w, h) =>
  Math.ceil(Math.sin((Math.abs(deg) * Math.PI) / 180) * (Math.max(w, h) / 2)) + 2;

// Slot rectangle grown by `pad` on each side, relative to the slot centre
const grow = (w, h, pad) => ({
  x: -w / 2 - pad.left,
  y: -h / 2 - pad.top,
  width: w + pad.left + pad.right,
  height: h + pad.top + pad.bottom,
});

const addAll = (pad, n) => ({
  top: pad.top + n,
  right: pad.right + n,
  bottom: pad.bottom + n,
  left: pad.left + n,
});

/**
 * Drawing spec for one photo slot.
 * @param style  one of PHOTO_STYLES
 * @param slot   { width, height }
 * @param i      slot index (alternates tilt / tape colours)
 * @param cover  baked mat to hide, { top, right, bottom, left }
 * @param mat    card colour for the arch / stitched styles
 * @returns { rotation, card?, photo, clip?, tapes?, stitch? }  (null for "original")
 */
export function photoStyleSpec(style, slot, i, cover, mat) {
  const w = slot.width;
  const h = slot.height;
  const short = Math.min(w, h);

  if (style === "polaroid" || style === "scrapbook") {
    const polaroid = style === "polaroid";
    const rotation = (polaroid ? POLAROID_TILT : SCRAPBOOK_TILT)[i % 4];
    const card = grow(w, h, addAll(cover, tiltMargin(rotation, w, h)));
    const side = Math.max(Math.round(short * (polaroid ? 0.05 : 0.025)), cover.left + 4);
    const top = Math.max(side, cover.top + 4);
    const bottom = polaroid ? side + Math.round(short * 0.12) : side;
    const photo = {
      x: card.x + side,
      y: card.y + top,
      width: card.width - side * 2,
      height: card.height - top - bottom,
    };
    let tapes = [];
    if (!polaroid) {
      const tw = Math.round(short * 0.3);
      const th = Math.round(tw * 0.32);
      const color = TAPE_COLORS[i % TAPE_COLORS.length];
      tapes = [
        { x: card.x + tw * 0.18, y: card.y + th * 0.2, width: tw, height: th, rotation: -38, fill: color },
        { x: card.x + card.width - tw * 0.18, y: card.y + th * 0.2, width: tw, height: th, rotation: 38, fill: color },
      ];
    }
    return {
      rotation,
      card: { ...card, fill: polaroid ? "#fffdf8" : "#ffffff", radius: polaroid ? 4 : 2, shadow: true },
      photo: { ...photo, radius: polaroid ? 2 : 0 },
      tapes,
    };
  }

  if (style === "arch" || style === "stitched") {
    const card = grow(w, h, cover);
    // Only frames with a baked mat need the card lifted off the background
    const hasCover = cover.left > 0;
    const photo = { x: -w / 2, y: -h / 2, width: w, height: h };
    if (style === "arch") {
      return {
        rotation: 0,
        card: { ...card, fill: mat, radius: 0, shadow: hasCover },
        photo: { ...photo, radius: 0 },
        clip: { kind: "arch", radius: Math.min(w / 2, h * 0.62) },
      };
    }
    const radius = Math.round(short * 0.12);
    const gap = Math.max(8, Math.round(short * 0.025));
    return {
      rotation: 0,
      card: { ...card, fill: mat, radius: 0, shadow: hasCover },
      photo: { ...photo, radius },
      stitch: {
        x: photo.x - gap,
        y: photo.y - gap,
        width: w + gap * 2,
        height: h + gap * 2,
        radius: radius + gap,
        strokeWidth: Math.max(3, Math.round(short / 110)),
      },
    };
  }

  return null; // "original": the photo exactly fills the slot
}

// Arch-topped clip path (canvas 2D) for a photo rectangle
export const archPath = (ctx, { x, y, width, height }, radius) => {
  const r = Math.min(radius, width / 2, height);
  ctx.beginPath();
  ctx.moveTo(x, y + height);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  ctx.lineTo(x + width - r, y);
  ctx.arc(x + width - r, y + r, r, Math.PI * 1.5, 0);
  ctx.lineTo(x + width, y + height);
  ctx.closePath();
};

// Dark or light ink that stands out on a colour like "#rrggbb"
export const contrastInk = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return l > 0.6 ? "rgba(40, 30, 20, 0.45)" : "rgba(255, 255, 255, 0.6)";
};
