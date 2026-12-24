// Artwork for the live face effects. Each piece is an SVG drawn in its own
// viewBox; `pivot` (0–1 of the image) is the point that gets pinned to the face.
import { svgDoc, svgUrl, starPoints, HOLLY_LEAF } from "./svg";

export const SANTA_HAT_BODY = `
<defs>
  <linearGradient id="hatRed" x1="0" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#ef4a3f"/><stop offset="1" stop-color="#a5161c"/></linearGradient>
  <radialGradient id="fluff" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde4ec"/></radialGradient>
</defs>
<path d="M32 208 C46 124 108 38 190 32 C246 28 280 62 286 122 C264 98 236 90 216 94 C234 128 250 168 272 208 Z" fill="url(#hatRed)"/>
<path d="M70 196 C92 132 136 74 192 60" fill="none" stroke="#ff7a6b" stroke-width="12" stroke-linecap="round" opacity="0.45"/>
<rect x="14" y="186" width="276" height="62" rx="31" fill="url(#fluff)"/>
<g fill="#ffffff"><circle cx="48" cy="202" r="11"/><circle cx="110" cy="197" r="10"/><circle cx="178" cy="200" r="11"/><circle cx="246" cy="198" r="10"/></g>
<circle cx="286" cy="124" r="27" fill="url(#fluff)"/>
<circle cx="277" cy="113" r="8" fill="#ffffff"/>`;

const santaHat = svgDoc("0 0 320 260", SANTA_HAT_BODY, 640, 520);

const beard = svgDoc(
  "0 0 300 320",
  `<defs><radialGradient id="bw" cx="0.5" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6dee8"/></radialGradient></defs>
  <path d="M18 40 C2 130 30 210 80 262 C110 292 132 312 150 314 C168 312 190 292 220 262 C270 210 298 130 282 40 C262 78 232 92 206 86 C200 124 180 156 150 156 C120 156 100 124 94 86 C68 92 38 78 18 40 Z" fill="url(#bw)"/>
  <g fill="none" stroke="#c5d0dc" stroke-width="5" stroke-linecap="round">
    <path d="M66 150 q14 18 0 36"/><path d="M106 196 q14 18 0 36"/><path d="M150 236 q14 18 0 36"/><path d="M194 196 q14 18 0 36"/><path d="M234 150 q14 18 0 36"/>
  </g>
  <path d="M150 70 C128 40 82 34 44 62 C70 58 96 86 150 86 Z" fill="#ffffff" stroke="#d3dbe4" stroke-width="3"/>
  <path d="M150 70 C172 40 218 34 256 62 C230 58 204 86 150 86 Z" fill="#ffffff" stroke="#d3dbe4" stroke-width="3"/>`,
  600,
  640
);

const antlerSide = `
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#6b4226" stroke-width="22"><path d="M160 240 C150 180 110 120 70 40"/><path d="M128 150 C100 140 76 140 44 120"/><path d="M104 104 C118 84 126 66 128 36"/><path d="M84 72 C64 66 44 58 26 40"/></g>
  <path d="M156 228 C146 176 108 118 72 50" stroke="#9a6a43" stroke-width="8" opacity="0.8"/>
</g>
<ellipse cx="190" cy="236" rx="30" ry="13" fill="#8a5a34" transform="rotate(-28 190 236)"/>
<ellipse cx="192" cy="235" rx="18" ry="6" fill="#e8a4a4" transform="rotate(-28 192 235)"/>`;

const antlers = svgDoc(
  "0 0 400 260",
  `${antlerSide}<g transform="translate(400 0) scale(-1 1)">${antlerSide}</g>`,
  800,
  520
);

const redNose = svgDoc(
  "0 0 100 100",
  `<defs><radialGradient id="n" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#ff7a6e"/><stop offset="0.6" stop-color="#e0222a"/><stop offset="1" stop-color="#9c0d14"/></radialGradient></defs>
  <circle cx="50" cy="50" r="44" fill="url(#n)"/>
  <ellipse cx="36" cy="32" rx="14" ry="9" fill="#ffffff" opacity="0.75" transform="rotate(-30 36 32)"/>`,
  200,
  200
);

const elfHat = svgDoc(
  "0 0 300 300",
  `<defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1f7a45"/><stop offset="1" stop-color="#3cbf72"/></linearGradient></defs>
  <path d="M40 232 C88 170 128 84 252 26 C226 98 236 170 262 232 Z" fill="url(#g)"/>
  <path d="M88 216 C120 160 160 100 236 52" stroke="#6fd99a" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.5"/>
  <path d="M24 218 H276 V256 L255 280 L234 256 L213 280 L192 256 L171 280 L150 256 L129 280 L108 256 L87 280 L66 256 L45 280 L24 256 Z" fill="#d43a32"/>
  <path d="M24 220 H276" stroke="#f2c14e" stroke-width="8"/>
  <circle cx="252" cy="28" r="19" fill="#f2c14e" stroke="#b8872a" stroke-width="4"/>
  <circle cx="246" cy="21" r="5" fill="#fff4c9"/>`,
  600,
  600
);

// Perky ear pointing up: the base sits on the head, the tip leans outward
const dogEar = svgDoc(
  "0 0 140 200",
  `<path d="M10 196 C2 132 22 56 66 10 C76 0 90 2 96 14 C124 72 140 138 130 196 Z" fill="#7b4f2c"/>
  <path d="M38 190 C34 138 48 84 72 46 C78 38 86 40 89 48 C104 92 112 140 104 190 Z" fill="#e9a48c"/>
  <path d="M10 196 C30 178 52 184 70 192 C88 184 110 178 130 196 Z" fill="#5f3b1f"/>`,
  280,
  400
);

const dogNose = svgDoc(
  "0 0 120 90",
  `<path d="M10 22 C10 4 110 4 110 22 C110 50 80 82 60 84 C40 82 10 50 10 22 Z" fill="#2a1d18"/>
  <ellipse cx="42" cy="22" rx="16" ry="8" fill="#ffffff" opacity="0.35"/>`,
  240,
  180
);

const tongue = svgDoc(
  "0 0 100 140",
  `<path d="M8 0 H92 V80 C92 118 72 136 50 136 C28 136 8 118 8 80 Z" fill="#f07b93"/>
  <path d="M50 14 V100" stroke="#d6546f" stroke-width="6" stroke-linecap="round"/>`,
  200,
  280
);

const hollyCrown = (() => {
  const cx = 180;
  const cy = 260;
  const r = 170;
  let leaves = "";
  let berries = "";
  for (let i = 0; i <= 10; i++) {
    const deg = -62 + i * 12.4;
    const a = (deg * Math.PI) / 180;
    const x = cx + r * Math.sin(a);
    const y = cy - r * Math.cos(a);
    leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg - 60).toFixed(1)})"><path d="${HOLLY_LEAF}" fill="#1f6b3a"/><path d="M4 0 H62" stroke="#3a9a5e" stroke-width="3"/></g>`;
    leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg + 240).toFixed(1)})"><path d="${HOLLY_LEAF}" fill="#2a8048"/><path d="M4 0 H62" stroke="#4fb070" stroke-width="3"/></g>`;
    if (i % 2 === 1) {
      berries += `<circle cx="${(x - 8).toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="10" fill="#d1232b"/><circle cx="${(x + 8).toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="10" fill="#e0313a"/><circle cx="${x.toFixed(1)}" cy="${(y - 9).toFixed(1)}" r="10" fill="#c21d25"/><circle cx="${(x - 3).toFixed(1)}" cy="${(y - 13).toFixed(1)}" r="3" fill="#fff" opacity="0.7"/>`;
    }
  }
  return svgDoc("0 0 360 210", leaves + berries, 720, 420);
})();

const starGlasses = svgDoc(
  "0 0 400 170",
  `<path d="M172 78 Q200 60 228 78" fill="none" stroke="#e8b33a" stroke-width="10" stroke-linecap="round"/>
  <polygon points="${starPoints(112, 88, 76, 36)}" fill="#3c1a5c" fill-opacity="0.55" stroke="#f2c14e" stroke-width="12" stroke-linejoin="round"/>
  <polygon points="${starPoints(288, 88, 76, 36)}" fill="#3c1a5c" fill-opacity="0.55" stroke="#f2c14e" stroke-width="12" stroke-linejoin="round"/>
  <path d="M92 70 L106 60" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  <path d="M268 70 L282 60" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`,
  800,
  340
);

// Classic pixel "deal with it" shades
export const PIXEL_SHADES_BODY = (() => {
  const rows = [
    "##########################",
    ".########################.",
    "..##########..##########..",
    "..##########..##########..",
    "...########....########...",
    "....######......######....",
  ];
  const white = new Set(["4,2", "5,3", "16,2", "17,3"]);
  let rects = "";
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== "#") return;
      rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${white.has(`${x},${y}`) ? "#ffffff" : "#111111"}"/>`;
    })
  );
  return `<g shape-rendering="crispEdges">${rects}</g>`;
})();

const pixelShades = svgDoc("0 0 26 6", PIXEL_SHADES_BODY, 780, 180);

const crown = svgDoc(
  "0 0 300 210",
  `<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#d99a1e"/></linearGradient></defs>
  <path d="M24 186 L34 64 L92 124 L150 34 L208 124 L266 64 L276 186 Z" fill="url(#gold)" stroke="#b37a12" stroke-width="6" stroke-linejoin="round"/>
  <rect x="24" y="150" width="252" height="40" rx="8" fill="#e8b33a" stroke="#b37a12" stroke-width="6"/>
  <g fill="#ffe08a" stroke="#b37a12" stroke-width="5"><circle cx="34" cy="60" r="12"/><circle cx="150" cy="30" r="13"/><circle cx="266" cy="60" r="12"/></g>
  <circle cx="90" cy="170" r="10" fill="#d1232b"/><circle cx="150" cy="170" r="12" fill="#2a9d5c"/><circle cx="210" cy="170" r="10" fill="#2d6fd6"/>
  <path d="M60 120 L70 100" stroke="#fff6d0" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
  600,
  420
);

const snowflakeIcon = svgDoc(
  "0 0 200 200",
  `<g stroke="#9fd3ff" stroke-width="12" stroke-linecap="round" fill="none">${[0, 60, 120, 180, 240, 300]
    .map(
      (r) =>
        `<g transform="rotate(${r} 100 100)"><path d="M100 100 V24 M100 52 L80 34 M100 52 L120 34 M100 78 L86 64 M100 78 L114 64"/></g>`
    )
    .join("")}</g>`,
  200,
  200
);

const lightsIcon = svgDoc(
  "0 0 200 120",
  `<path d="M6 20 Q100 90 194 20" fill="none" stroke="#2b2b2b" stroke-width="5"/>
  ${[
    [36, 46, "#ff4d4d"],
    [74, 62, "#ffd34d"],
    [112, 64, "#4dd2ff"],
    [150, 52, "#6dff8a"],
  ]
    .map(
      ([x, y, c]) =>
        `<rect x="${x - 6}" y="${y - 6}" width="12" height="10" rx="2" fill="#555"/><ellipse cx="${x}" cy="${y + 18}" rx="11" ry="16" fill="${c}"/>`
    )
    .join("")}`,
  200,
  120
);

const blushIcon = svgDoc(
  "0 0 200 120",
  `<ellipse cx="50" cy="70" rx="38" ry="24" fill="#ff8fab" opacity="0.8"/>
  <ellipse cx="150" cy="70" rx="38" ry="24" fill="#ff8fab" opacity="0.8"/>
  <path d="M100 6 Q100 30 124 30 Q100 30 100 54 Q100 30 76 30 Q100 30 100 6Z" fill="#ffd34d"/>`,
  200,
  120
);

export const FACE_ART = {
  santaHat: { src: svgUrl(santaHat), aspect: 260 / 320, pivot: [0.5, 0.83] },
  beard: { src: svgUrl(beard), aspect: 320 / 300, pivot: [0.5, 0.23] },
  antlers: { src: svgUrl(antlers), aspect: 260 / 400, pivot: [0.5, 0.93] },
  redNose: { src: svgUrl(redNose), aspect: 1, pivot: [0.5, 0.5] },
  elfHat: { src: svgUrl(elfHat), aspect: 1, pivot: [0.5, 0.8] },
  dogEar: { src: svgUrl(dogEar), aspect: 200 / 140, pivot: [0.5, 0.94] },
  dogNose: { src: svgUrl(dogNose), aspect: 90 / 120, pivot: [0.5, 0.45] },
  tongue: { src: svgUrl(tongue), aspect: 140 / 100, pivot: [0.5, 0.03] },
  hollyCrown: { src: svgUrl(hollyCrown), aspect: 210 / 360, pivot: [0.5, 0.43] },
  starGlasses: { src: svgUrl(starGlasses), aspect: 170 / 400, pivot: [0.5, 0.52] },
  pixelShades: { src: svgUrl(pixelShades), aspect: 6 / 26, pivot: [0.5, 0.4] },
  crown: { src: svgUrl(crown), aspect: 210 / 300, pivot: [0.5, 0.9] },
  snowflake: { src: svgUrl(snowflakeIcon), aspect: 1, pivot: [0.5, 0.5] },
  lights: { src: svgUrl(lightsIcon), aspect: 0.6, pivot: [0.5, 0.5] },
  blush: { src: svgUrl(blushIcon), aspect: 0.6, pivot: [0.5, 0.5] },
};
