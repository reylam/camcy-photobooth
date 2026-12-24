// Camera backgrounds: what replaces everything behind the person on /cheers.
// Scenes are painted in code at the video's size, so they stay sharp on any
// camera and cost nothing to download.

// Small seeded random so a scene looks the same on every frame and every size
function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const linear = (ctx, h, stops) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  return g;
};

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function snow(ctx, w, h, rand, count, maxSize) {
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.55;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, (0.4 + rand()) * maxSize, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function sparkle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function trees(ctx, w, h, rand, { count, base, height, color }) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = (i / (count - 1)) * w + (rand() - 0.5) * (w / count);
    const th = height * (0.7 + rand() * 0.5);
    const tw = th * 0.55;
    ctx.beginPath();
    ctx.moveTo(x, base - th);
    ctx.lineTo(x + tw / 2, base);
    ctx.lineTo(x - tw / 2, base);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillRect(0, base - 1, w, h - base + 1);
}

const SCENES = {
  "snowy-night": (ctx, w, h, u) => {
    const rand = seeded(7);
    ctx.fillStyle = linear(ctx, h, [[0, "#0a1630"], [0.7, "#24406c"], [1, "#3b5d8c"]]);
    ctx.fillRect(0, 0, w, h);
    glow(ctx, w * 0.8, h * 0.2, h * 0.28, "#fff6dc", 0.35);
    ctx.fillStyle = "#f7f0da";
    ctx.beginPath();
    ctx.arc(w * 0.8, h * 0.2, h * 0.075, 0, Math.PI * 2);
    ctx.fill();
    snow(ctx, w, h * 0.85, rand, 140, 2.4 * u);
    ctx.fillStyle = "#e9f1fa";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.86);
    ctx.quadraticCurveTo(w * 0.25, h * 0.78, w * 0.5, h * 0.87);
    ctx.quadraticCurveTo(w * 0.75, h * 0.94, w, h * 0.82);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
  },

  "cozy-lights": (ctx, w, h, u) => {
    const rand = seeded(21);
    ctx.fillStyle = linear(ctx, h, [[0, "#2e150c"], [1, "#120806"]]);
    ctx.fillRect(0, 0, w, h);
    const colors = ["#f2c14e", "#ff8a3d", "#e0453a", "#ffd98a", "#7bd389"];
    for (let i = 0; i < 46; i++) {
      const r = (18 + rand() * 46) * u;
      glow(ctx, rand() * w, rand() * h, r, colors[i % colors.length], 0.2 + rand() * 0.4);
    }
  },

  "red-studio": (ctx, w, h, u) => {
    const rand = seeded(3);
    const g = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.hypot(w, h) * 0.6);
    g.addColorStop(0, "#d6443b");
    g.addColorStop(1, "#4f0c0c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f2cf7a";
    for (let i = 0; i < 34; i++) {
      ctx.globalAlpha = 0.4 + rand() * 0.6;
      sparkle(ctx, rand() * w, rand() * h, (3 + rand() * 9) * u);
    }
    ctx.globalAlpha = 1;
  },

  "pine-forest": (ctx, w, h, u) => {
    const rand = seeded(11);
    ctx.fillStyle = linear(ctx, h, [[0, "#0d2238"], [0.6, "#1f4a52"], [1, "#2f6b5a"]]);
    ctx.fillRect(0, 0, w, h);
    trees(ctx, w, h, rand, { count: 11, base: h * 0.78, height: h * 0.42, color: "#21493d" });
    trees(ctx, w, h, rand, { count: 8, base: h * 0.9, height: h * 0.55, color: "#123026" });
    snow(ctx, w, h, rand, 120, 2.2 * u);
    ctx.fillStyle = "#eef4f6";
    ctx.fillRect(0, h * 0.93, w, h * 0.07);
  },

  "candy-cane": (ctx, w, h, u) => {
    ctx.fillStyle = "#f6efe6";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 4);
    const stripe = 44 * u;
    const reach = Math.hypot(w, h);
    ctx.fillStyle = "#c8322f";
    for (let x = -reach; x < reach; x += stripe * 2) ctx.fillRect(x, -reach, stripe, reach * 2);
    ctx.restore();
  },
};

export const BACKGROUNDS = [
  { id: "none", label: "None" },
  { id: "blur", label: "Blur" },
  { id: "snowy-night", label: "Snowy Night" },
  { id: "cozy-lights", label: "Cozy Lights" },
  { id: "red-studio", label: "Red Studio" },
  { id: "pine-forest", label: "Pine Forest" },
  { id: "candy-cane", label: "Candy Cane" },
  { id: "custom", label: "Your Photo" },
];

export const isScene = (id) => id in SCENES;

const sceneCache = new Map();

/** A canvas with the scene painted at `width`×`height` (cached). */
export function renderScene(id, width, height) {
  const key = `${id}:${width}x${height}`;
  if (!sceneCache.has(key)) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    // Sizes in the painters are tuned for a 640px wide frame
    SCENES[id](canvas.getContext("2d"), width, height, width / 640);
    sceneCache.set(key, canvas);
  }
  return sceneCache.get(key);
}

const thumbCache = new Map();
export function sceneThumb(id) {
  if (!thumbCache.has(id)) thumbCache.set(id, renderScene(id, 160, 120).toDataURL());
  return thumbCache.get(id);
}

/** Draws `image` over the whole canvas like CSS object-fit: cover. */
export function drawCover(ctx, image, width, height, mirrored = false) {
  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  const scale = Math.max(width / iw, height / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.save();
  if (mirrored) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(image, (width - dw) / 2, (height - dh) / 2, dw, dh);
  ctx.restore();
}
