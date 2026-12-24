// Live camera effects (Instagram-style). Face effects pin artwork to face
// landmarks from MediaPipe; frame effects draw over the whole picture.
import { FACE_ART } from "../art/faceArt";

/* ---------- Artwork images ---------- */

const images = {};
export const getArtImage = (name) => {
  if (!images[name]) {
    const img = new Image();
    img.src = FACE_ART[name].src;
    images[name] = img;
  }
  return images[name];
};

/* ---------- Face geometry ---------- */

// MediaPipe Face Mesh landmark indices
const LM = {
  forehead: 10,
  chin: 152,
  noseTip: 1,
  faceLeft: 234,
  faceRight: 454,
  upperLip: 13,
  lowerLip: 14,
  eyeLOuter: 33,
  eyeLInner: 133,
  eyeROuter: 263,
  eyeRInner: 362,
  cheekL: 205,
  cheekR: 425,
};

const mid = (a, b, t = 0.5) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

// Turns 478 normalized landmarks into a small "face frame" in pixels:
// width, roll angle, and helpers to place things relative to the face.
export function faceFrame(landmarks, width, height) {
  const P = (i) => ({ x: landmarks[i].x * width, y: landmarks[i].y * height });
  const left = P(LM.faceLeft);
  const right = P(LM.faceRight);
  const dx = right.x - left.x;
  const dy = right.y - left.y;
  const w = Math.hypot(dx, dy) || 1;
  const ux = dx / w;
  const uy = dy / w;
  // "up" relative to the face (perpendicular to the eye line)
  const vx = uy;
  const vy = -ux;

  const upperLip = P(LM.upperLip);
  const lowerLip = P(LM.lowerLip);
  const eyeL = mid(P(LM.eyeLOuter), P(LM.eyeLInner));
  const eyeR = mid(P(LM.eyeROuter), P(LM.eyeRInner));

  return {
    w,
    angle: Math.atan2(dy, dx),
    forehead: P(LM.forehead),
    chin: P(LM.chin),
    nose: P(LM.noseTip),
    upperLip,
    lowerLip,
    eyes: mid(eyeL, eyeR),
    cheekL: P(LM.cheekL),
    cheekR: P(LM.cheekR),
    left,
    right,
    mouthOpen: Math.hypot(lowerLip.x - upperLip.x, lowerLip.y - upperLip.y) / w,
    // point = anchor moved `side` face-widths to the right and `up` face-widths up
    at(anchor, side = 0, up = 0) {
      return {
        x: anchor.x + (ux * side + vx * up) * w,
        y: anchor.y + (uy * side + vy * up) * w,
      };
    },
  };
}

/* ---------- Drawing helpers ---------- */

function drawArt(ctx, name, point, widthPx, angle, { flip = false, pivot } = {}) {
  const art = FACE_ART[name];
  const img = getArtImage(name);
  if (!img.complete || !img.naturalWidth) return;
  const w = widthPx;
  const h = widthPx * art.aspect;
  const [px, py] = pivot ?? art.pivot;
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.rotate(angle);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(img, -px * w, -py * h, w, h);
  ctx.restore();
}

function drawSparkle(ctx, x, y, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

/* ---------- Effects ---------- */

const santaHat = (ctx, f) =>
  drawArt(ctx, "santaHat", f.at(f.forehead, 0.02, 0.1), f.w * 1.45, f.angle);

const snowParticles = (state, count) => {
  if (!state.flakes) {
    state.flakes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.002 + Math.random() * 0.006,
      speed: 0.04 + Math.random() * 0.08,
      drift: Math.random() * Math.PI * 2,
    }));
  }
  return state.flakes;
};

export const EFFECTS = [
  { id: "none", label: "None", slots: [], needsFace: false, draw: () => {} },
  {
    id: "santa",
    label: "Santa Hat",
    slots: ["head"],
    icon: "santaHat",
    needsFace: true,
    draw: (ctx, { faces }) => faces.forEach((f) => santaHat(ctx, f)),
  },
  {
    id: "full-santa",
    label: "Full Santa",
    slots: ["head", "mouth"],
    icon: "beard",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) => {
        drawArt(ctx, "beard", mid(f.nose, f.upperLip, 0.5), f.w * 1.1, f.angle);
        santaHat(ctx, f);
      }),
  },
  {
    id: "reindeer",
    label: "Reindeer",
    slots: ["head", "nose"],
    icon: "antlers",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) => {
        drawArt(ctx, "antlers", f.at(f.forehead, 0, 0.12), f.w * 1.8, f.angle);
        ctx.save();
        ctx.shadowColor = "rgba(255, 50, 50, 0.85)";
        ctx.shadowBlur = f.w * 0.18;
        drawArt(ctx, "redNose", f.nose, f.w * 0.26, f.angle);
        ctx.restore();
      }),
  },
  {
    id: "elf",
    label: "Elf",
    slots: ["head"],
    icon: "elfHat",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) =>
        drawArt(ctx, "elfHat", f.at(f.forehead, 0, 0.06), f.w * 1.4, f.angle)
      ),
  },
  {
    id: "holly",
    label: "Holly Crown",
    slots: ["head"],
    icon: "hollyCrown",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) =>
        drawArt(ctx, "hollyCrown", f.at(f.forehead, 0, 0.2), f.w * 1.3, f.angle)
      ),
  },
  {
    id: "crown",
    label: "Royal",
    slots: ["head"],
    icon: "crown",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) =>
        drawArt(ctx, "crown", f.at(f.forehead, 0, 0.1), f.w * 1.0, f.angle)
      ),
  },
  {
    id: "star-glasses",
    label: "Star Shades",
    slots: ["eyes"],
    icon: "starGlasses",
    needsFace: true,
    draw: (ctx, { faces }) =>
      faces.forEach((f) => drawArt(ctx, "starGlasses", f.eyes, f.w * 1.2, f.angle)),
  },
  {
    id: "sigma",
    label: "Sigma",
    slots: ["eyes"],
    icon: "pixelShades",
    needsFace: true,
    // The shades slide down into place when a face shows up
    draw: (ctx, { faces, time, state }) => {
      if (faces.length && state.since === undefined) state.since = time;
      if (!faces.length) state.since = undefined;
      const drop = Math.max(0, 1 - (time - (state.since ?? time)) / 0.7);
      faces.forEach((f) =>
        drawArt(
          ctx,
          "pixelShades",
          f.at(f.eyes, 0, drop * drop * 1.5),
          f.w * 1.15,
          f.angle
        )
      );
    },
  },
  {
    id: "puppy",
    label: "Puppy",
    slots: ["head", "nose", "mouth"],
    icon: "dogNose",
    needsFace: true,
    // Open your mouth to stick the tongue out
    draw: (ctx, { faces }) =>
      faces.forEach((f) => {
        if (f.mouthOpen > 0.06) {
          drawArt(ctx, "tongue", mid(f.upperLip, f.lowerLip, 0.6), f.w * 0.3, f.angle);
        }
        // Ears stand up on top of the head and lean slightly outward
        // (the art leans right, so the left ear is the mirrored one)
        drawArt(ctx, "dogEar", f.at(f.forehead, -0.32, 0.12), f.w * 0.4, f.angle - 0.38, {
          flip: true,
        });
        drawArt(ctx, "dogEar", f.at(f.forehead, 0.32, 0.12), f.w * 0.4, f.angle + 0.38);
        drawArt(ctx, "dogNose", f.nose, f.w * 0.36, f.angle);
      }),
  },
  {
    id: "blush",
    label: "Rosy",
    slots: ["cheeks"],
    icon: "blush",
    needsFace: true,
    draw: (ctx, { faces, time }) =>
      faces.forEach((f) => {
        [f.cheekL, f.cheekR].forEach((c) => {
          const r = f.w * 0.17;
          const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r);
          g.addColorStop(0, "rgba(255, 90, 130, 0.8)");
          g.addColorStop(1, "rgba(255, 110, 150, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, r, r * 0.7, f.angle, 0, Math.PI * 2);
          ctx.fill();
        });
        [
          [-0.42, 0.22, 0],
          [0.46, 0.3, 1.3],
          [0.38, 0.5, 2.4],
        ].forEach(([side, up, phase]) => {
          const p = f.at(f.eyes, side, up);
          const pulse = 0.6 + 0.4 * Math.sin(time * 4 + phase);
          drawSparkle(ctx, p.x, p.y, f.w * 0.07 * pulse, phase > 2 ? "#ffffff" : "#ffd34d");
        });
      }),
  },
  {
    id: "snow-globe",
    label: "Snow Globe",
    slots: ["snow"],
    icon: "snowflake",
    needsFace: false,
    draw: (ctx, { width, height, time, state }) => {
      const dt = Math.min(0.05, time - (state.last ?? time));
      state.last = time;
      const flakes = snowParticles(state, 160);
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      flakes.forEach((p) => {
        p.y += p.speed * dt;
        p.x += Math.sin(time + p.drift) * 0.0006;
        if (p.y > 1.02) {
          p.y = -0.02;
          p.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r * width, 0, Math.PI * 2);
        ctx.fill();
      });
      const g = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.35,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.72
      );
      g.addColorStop(0, "rgba(220, 236, 255, 0)");
      g.addColorStop(1, "rgba(220, 236, 255, 0.65)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    },
  },
  {
    id: "lights",
    label: "Twinkle Lights",
    slots: ["lights"],
    icon: "lights",
    needsFace: false,
    draw: (ctx, { width, height, time }) => {
      const colors = ["#ff4d4d", "#ffd34d", "#4dd2ff", "#6dff8a", "#ff7ae0"];
      const s = width / 640;
      const swags = [
        [0, 0.5],
        [0.5, 1],
      ];
      let bulb = 0;
      swags.forEach(([a, b]) => {
        const x0 = a * width;
        const x1 = b * width;
        const y0 = height * 0.03;
        const cx = (x0 + x1) / 2;
        const cy = height * 0.2;
        ctx.strokeStyle = "#1f1f1f";
        ctx.lineWidth = 3 * s;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y0);
        ctx.stroke();
        for (let i = 1; i < 7; i++) {
          const t = i / 7;
          const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
          const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y0;
          const color = colors[bulb % colors.length];
          const on = 0.55 + 0.45 * Math.sin(time * 3 + bulb * 1.7);
          ctx.save();
          ctx.fillStyle = "#444";
          ctx.fillRect(x - 4 * s, y - 2 * s, 8 * s, 7 * s);
          ctx.globalAlpha = 0.5 + on * 0.5;
          ctx.shadowColor = color;
          ctx.shadowBlur = 22 * s * on;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(x, y + 14 * s, 7 * s, 11 * s, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          bulb++;
        }
      });
    },
  },
];

export const getEffect = (id) => EFFECTS.find((e) => e.id === id) ?? EFFECTS[0];

// Where each effect sits. Effects can be stacked, but only one per spot:
// picking a second hat swaps out the first one. Listed in drawing order,
// so glasses go over a beard and hats go over everything on the face.
const SLOT_ORDER = ["cheeks", "mouth", "nose", "eyes", "head", "snow", "lights"];

const layerOf = (effect) =>
  Math.max(-1, ...effect.slots.map((slot) => SLOT_ORDER.indexOf(slot)));

/** Turns an effect on or off, dropping any active effect that would overlap it. */
export function toggleEffect(activeIds, id) {
  if (id === "none") return [];
  if (activeIds.includes(id)) return activeIds.filter((active) => active !== id);
  const picked = getEffect(id);
  const kept = activeIds.filter(
    (active) => !getEffect(active).slots.some((slot) => picked.slots.includes(slot))
  );
  return [...kept, id];
}

/** Active effects in the order they should be drawn. */
export const effectsToDraw = (activeIds) =>
  activeIds
    .map(getEffect)
    .filter((effect) => effect.id !== "none")
    .sort((a, b) => layerOf(a) - layerOf(b));
