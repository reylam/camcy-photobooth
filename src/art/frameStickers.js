// Die-cut "frame stickers" for the non-Christmas Canva frames (minimal, cute,
// vintage, elegant, fun and seasonal). Same 200×200 box and die-cut look as
// the strip-editor stickers in ./stickers.js.
import { diecut, svgUrl, starPoints, sparklePath } from "./svg";

const HEART = "M100 172 C56 140 24 112 24 76 C24 50 44 32 68 32 C84 32 94 40 100 52 C106 40 116 32 132 32 C156 32 176 50 176 76 C176 112 144 140 100 172 Z";
const CLOUD = "M50 150 C24 150 14 132 18 116 C22 100 38 92 54 96 C56 66 82 48 110 54 C130 58 144 72 148 90 C168 86 186 102 184 122 C182 140 168 150 150 150 Z";

// A flower with `n` round petals around (cx, cy)
const petals = (cx, cy, n, dist, r, fill) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `<circle cx="${(cx + Math.cos(a) * dist).toFixed(1)}" cy="${(cy + Math.sin(a) * dist).toFixed(1)}" r="${r}" fill="${fill}"/>`;
  }).join("");

// Pixel art: every "#" in the rows is one square of the given colour
const pixels = (rows, size, x0, y0, fill) =>
  rows
    .flatMap((row, y) =>
      [...row].map((c, x) =>
        c === "#" ? `<rect x="${x0 + x * size}" y="${y0 + y * size}" width="${size}" height="${size}" fill="${fill}"/>` : ""
      )
    )
    .join("");

const ART = {
  /* ---- minimalist / clean ---- */
  "paper-clip": `<path d="M78 40 V140 C78 164 122 164 122 140 V56 C122 40 98 40 98 56 V132" fill="none" stroke="#3a3a3a" stroke-width="10" stroke-linecap="round" transform="rotate(20 100 100)"/>`,
  "hello-tag": `<rect x="26" y="66" width="148" height="72" rx="12" fill="#1a1a1a"/>
    <circle cx="48" cy="102" r="7" fill="#fafaf7"/>
    <text x="114" y="116" font-family="Georgia, serif" font-size="38" font-style="italic" fill="#fafaf7" text-anchor="middle">hello</text>`,
  "line-star": `<polygon points="${starPoints(100, 104, 76, 32)}" fill="#fafaf7" stroke="#1a1a1a" stroke-width="7" stroke-linejoin="round"/>`,
  "leaf-sprig": `<path d="M100 178 C98 130 100 80 112 26" fill="none" stroke="#4d5a42" stroke-width="6" stroke-linecap="round"/>
    ${[[100, 150, -1], [101, 120, 1], [104, 92, -1], [108, 64, 1], [111, 40, -1]]
      .map(([x, y, s]) => `<ellipse cx="${x + s * 24}" cy="${y - 8}" rx="24" ry="11" fill="#8fa57d" transform="rotate(${s * -30} ${x + s * 24} ${y - 8})"/>`)
      .join("")}`,
  daisy: `${petals(100, 100, 10, 48, 24, "#ffffff")}<circle cx="100" cy="100" r="30" fill="#f2c14e"/><circle cx="92" cy="92" r="8" fill="#f8d97a"/>`,
  "sage-sun": `<circle cx="100" cy="100" r="44" fill="#eef1e8" stroke="#4d5a42" stroke-width="6"/>
    <g stroke="#4d5a42" stroke-width="7" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return `<line x1="${(100 + Math.cos(a) * 60).toFixed(1)}" y1="${(100 + Math.sin(a) * 60).toFixed(1)}" x2="${(100 + Math.cos(a) * 82).toFixed(1)}" y2="${(100 + Math.sin(a) * 82).toFixed(1)}"/>`;
    }).join("")}</g>`,

  /* ---- cute / pastel ---- */
  strawberry: `<path d="M100 182 C56 160 30 120 38 84 C44 60 70 52 100 58 C130 52 156 60 162 84 C170 120 144 160 100 182 Z" fill="#e05780"/>
    <g fill="#ffe3ea">${[[76, 92], [104, 86], [128, 96], [88, 118], [116, 120], [100, 146], [70, 126], [134, 128]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6"/>`).join("")}</g>
    <path d="M100 62 L72 44 L92 50 L100 28 L108 50 L128 44 Z" fill="#3cb06a"/>`,
  "pink-heart": `<path d="${HEART}" fill="#ff8fab"/><ellipse cx="66" cy="70" rx="14" ry="9" fill="#ffffff" opacity="0.6" transform="rotate(-35 66 70)"/>`,
  bow: `<path d="M100 96 C70 54 28 60 32 96 C36 132 74 128 100 104 Z" fill="#ff8fab"/>
    <path d="M100 96 C130 54 172 60 168 96 C164 132 126 128 100 104 Z" fill="#ff8fab"/>
    <path d="M92 104 L70 170 L88 162 L96 176 L104 112 Z M108 104 L130 170 L112 162 L104 176 L96 112 Z" fill="#e05780"/>
    <circle cx="100" cy="100" r="16" fill="#e05780"/>`,
  "happy-cloud": `<path d="${CLOUD}" fill="#ffffff" stroke="#c8c1ef" stroke-width="5"/>
    <circle cx="82" cy="112" r="6" fill="#6c63c7"/><circle cx="122" cy="112" r="6" fill="#6c63c7"/>
    <path d="M92 126 Q102 136 112 126" stroke="#6c63c7" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="68" cy="126" r="8" fill="#ff8fab" opacity="0.6"/><circle cx="136" cy="126" r="8" fill="#ff8fab" opacity="0.6"/>`,
  rainbow: `${["#ff8fab", "#f7d65a", "#8fd6b4", "#8fb8f7"].map((c, i) => `<path d="M${30 + i * 14} 150 A${70 - i * 14} ${70 - i * 14} 0 0 1 ${170 - i * 14} 150" fill="none" stroke="${c}" stroke-width="14"/>`).join("")}
    <path d="M14 160 C4 160 4 140 18 140 C20 126 40 124 46 136 C60 134 64 160 46 160 Z" fill="#ffffff" stroke="#e3e0f5" stroke-width="3"/>
    <path d="M154 160 C140 160 140 140 156 140 C158 126 178 124 184 136 C196 136 198 160 184 160 Z" fill="#ffffff" stroke="#e3e0f5" stroke-width="3"/>`,
  "yellow-star": `<polygon points="${starPoints(100, 106, 80, 36)}" fill="#f7d65a" stroke="#e0b52a" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="86" cy="110" r="5" fill="#6c63c7"/><circle cx="114" cy="110" r="5" fill="#6c63c7"/>
    <path d="M92 122 Q100 130 108 122" stroke="#6c63c7" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  /* ---- vintage / retro ---- */
  "groovy-flower": `${petals(100, 100, 6, 46, 34, "#e09f3e")}<circle cx="100" cy="100" r="34" fill="#c4501e"/><circle cx="100" cy="100" r="16" fill="#f4e1c1"/>`,
  "retro-sun": `<defs><clipPath id="sun"><circle cx="100" cy="100" r="78"/></clipPath></defs>
    <circle cx="100" cy="100" r="78" fill="#c4501e"/>
    <g clip-path="url(#sun)">${[0, 1, 2, 3].map((i) => `<rect x="18" y="${104 + i * 16}" width="164" height="${5 + i * 2}" fill="#f4e1c1"/>`).join("")}</g>
    <circle cx="100" cy="100" r="78" fill="none" stroke="#7a4a24" stroke-width="6"/>`,
  "smile-face": `<circle cx="100" cy="100" r="76" fill="#f2c14e" stroke="#7a4a24" stroke-width="6"/>
    <ellipse cx="76" cy="84" rx="8" ry="14" fill="#3b2414"/><ellipse cx="124" cy="84" rx="8" ry="14" fill="#3b2414"/>
    <path d="M58 112 Q100 160 142 112" stroke="#3b2414" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  "love-stamp": `<rect x="34" y="34" width="132" height="132" fill="#fffaf0" stroke="#e98a8a" stroke-width="6" stroke-dasharray="10 8"/>
    <path d="M100 140 C76 122 58 106 58 86 C58 72 70 62 82 62 C90 62 96 66 100 74 C104 66 110 62 118 62 C130 62 142 72 142 86 C142 106 124 122 100 140 Z" fill="#e98a8a"/>
    <text x="100" y="160" font-family="Courier New, monospace" font-size="15" fill="#5e4630" text-anchor="middle">LOVE · 2026</text>`,
  "washi-heart": `<rect x="20" y="78" width="160" height="44" fill="#8ab6c4" opacity="0.9" transform="rotate(-12 100 100)"/>
    <path d="${HEART}" fill="#e98a8a" transform="translate(40 40) scale(0.6)"/>`,
  "photo-camera": `<rect x="28" y="64" width="144" height="100" rx="16" fill="#5e4630"/>
    <rect x="62" y="48" width="44" height="22" rx="6" fill="#5e4630"/>
    <circle cx="100" cy="114" r="36" fill="#f2d58a" stroke="#fffaf0" stroke-width="8"/>
    <circle cx="100" cy="114" r="16" fill="#3e2c1c"/><circle cx="148" cy="84" r="7" fill="#e98a8a"/>`,

  /* ---- elegant / luxury ---- */
  diamond: `<path d="M56 50 H144 L178 88 L100 170 L22 88 Z" fill="#e8cf8a" stroke="#8a6d2c" stroke-width="5" stroke-linejoin="round"/>
    <path d="M22 88 H178 M56 50 L76 88 L100 170 L124 88 L144 50 M76 88 L100 50 L124 88" fill="none" stroke="#8a6d2c" stroke-width="4" stroke-linejoin="round"/>`,
  "gold-sparkle": `<path d="${sparklePath(90, 96, 70)}" fill="#c9a54c"/><path d="${sparklePath(150, 50, 26)}" fill="#e8cf8a"/><path d="${sparklePath(152, 150, 18)}" fill="#e8cf8a"/>`,
  champagne: `<g transform="rotate(-14 80 100)"><path d="M58 30 H102 C104 70 96 92 80 96 C64 92 56 70 58 30 Z" fill="#f5c04a" opacity="0.9" stroke="#8a6d2c" stroke-width="4"/>
      <rect x="77" y="96" width="6" height="56" fill="#8a6d2c"/><rect x="58" y="150" width="44" height="8" rx="4" fill="#8a6d2c"/></g>
    <g transform="rotate(14 124 100)"><path d="M102 30 H146 C148 70 140 92 124 96 C108 92 100 70 102 30 Z" fill="#f5c04a" opacity="0.9" stroke="#8a6d2c" stroke-width="4"/>
      <rect x="121" y="96" width="6" height="56" fill="#8a6d2c"/><rect x="102" y="150" width="44" height="8" rx="4" fill="#8a6d2c"/></g>
    <circle cx="96" cy="24" r="5" fill="#e8cf8a"/><circle cx="112" cy="14" r="4" fill="#e8cf8a"/>`,
  rose: `<circle cx="100" cy="92" r="58" fill="#d4a5a5"/>
    <path d="M100 52 C130 56 136 92 112 104 C88 116 70 92 86 76 C98 66 114 74 110 88" fill="none" stroke="#b76e79" stroke-width="7" stroke-linecap="round"/>
    <path d="M52 108 C70 140 130 140 148 108" fill="none" stroke="#b76e79" stroke-width="6" stroke-linecap="round"/>
    <path d="M100 150 C92 170 74 178 58 172 C66 160 82 152 100 150 Z M100 150 C108 170 126 178 142 172 C134 160 118 152 100 150 Z" fill="#8fa57d"/>`,
  "rose-heart": `<path d="${HEART}" fill="#b76e79"/><path d="${HEART}" fill="none" stroke="#f7ebe8" stroke-width="5" transform="translate(20 20) scale(0.8)"/>`,
  pearls: `${Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI * (0.15 + (i / 8) * 0.7);
      return `<circle cx="${(100 - Math.cos(a) * 70).toFixed(1)}" cy="${(40 + Math.sin(a) * 90).toFixed(1)}" r="14" fill="#fffaf5" stroke="#d4a5a5" stroke-width="3"/>`;
    }).join("")}<circle cx="100" cy="150" r="22" fill="#fffaf5" stroke="#b76e79" stroke-width="4"/>`,

  /* ---- fun / playful ---- */
  "wow-bubble": `<path d="M100 18 L118 52 L156 36 L148 74 L186 86 L152 108 L172 142 L134 138 L126 176 L100 148 L74 176 L66 138 L28 142 L48 108 L14 86 L52 74 L44 36 L82 52 Z" fill="#ee4266" stroke="#1b1b1b" stroke-width="6" stroke-linejoin="round"/>
    <text x="100" y="114" font-family="Impact, Arial Black, sans-serif" font-size="42" fill="#ffd23f" stroke="#1b1b1b" stroke-width="3" text-anchor="middle">WOW!</text>`,
  lightning: `<path d="M116 16 L48 110 H94 L78 184 L154 82 H106 Z" fill="#ffd23f" stroke="#1b1b1b" stroke-width="7" stroke-linejoin="round"/>`,
  "pop-heart": `<path d="${HEART}" fill="#3bceac" stroke="#1b1b1b" stroke-width="7"/><circle cx="70" cy="74" r="10" fill="#ffffff"/>`,
  "pixel-heart": pixels([".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."], 22, 23, 34, "#ff3cac"),
  "pixel-star": pixels(["....#....", "...###...", "#########", ".#######.", "..#####..", ".###.###.", "##.....##"], 20, 10, 30, "#f9f871"),
  controller: `<path d="M50 70 H150 C176 70 190 100 186 128 C182 156 160 162 146 146 L132 130 H68 L54 146 C40 162 18 156 14 128 C10 100 24 70 50 70 Z" fill="#7b61ff" stroke="#3cf2ff" stroke-width="5"/>
    <rect x="44" y="96" width="12" height="36" fill="#120a2a"/><rect x="32" y="108" width="36" height="12" fill="#120a2a"/>
    <circle cx="140" cy="102" r="9" fill="#ff3cac"/><circle cx="158" cy="120" r="9" fill="#3cf2ff"/>`,

  /* ---- seasonal / special event ---- */
  cake: `<rect x="36" y="104" width="128" height="66" rx="10" fill="#ffb3b3"/>
    <path d="M36 120 C52 134 68 108 84 122 C100 136 116 108 132 122 C148 134 164 112 164 112 V104 H36 Z" fill="#fff4e0"/>
    <rect x="28" y="166" width="144" height="12" rx="6" fill="#4ecdc4"/>
    ${[66, 100, 134].map((x, i) => `<rect x="${x - 5}" y="66" width="10" height="38" rx="3" fill="${["#ff6b6b", "#6c5ce7", "#4ecdc4"][i]}"/><path d="M${x} 46 C${x + 10} 58 ${x + 6} 66 ${x} 66 C${x - 6} 66 ${x - 10} 58 ${x} 46 Z" fill="#ffd93d"/>`).join("")}`,
  balloon: `<path d="M100 150 C96 166 108 174 100 190" stroke="#9a6a3a" stroke-width="3" fill="none"/>
    <ellipse cx="100" cy="84" rx="56" ry="66" fill="#ff6b6b"/><path d="M92 148 H108 L100 140 Z" fill="#ff6b6b"/>
    <ellipse cx="78" cy="60" rx="12" ry="20" fill="#ffffff" opacity="0.5" transform="rotate(-25 78 60)"/>`,
  "party-hat": `<path d="M100 22 L156 170 H44 Z" fill="#6c5ce7"/>
    <path d="M86 60 L114 60 M72 98 L128 98 M58 136 L142 136" stroke="#ffd93d" stroke-width="10" stroke-linecap="round"/>
    <circle cx="100" cy="22" r="14" fill="#ff6b6b"/><rect x="38" y="164" width="124" height="14" rx="7" fill="#4ecdc4"/>`,
  "clock-12": `<circle cx="100" cy="100" r="76" fill="#f5c04a" stroke="#8a6d2c" stroke-width="6"/><circle cx="100" cy="100" r="62" fill="#1d1d2b"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return `<circle cx="${(100 + Math.sin(a) * 50).toFixed(1)}" cy="${(100 - Math.cos(a) * 50).toFixed(1)}" r="${i % 3 ? 3 : 6}" fill="#f5c04a"/>`;
    }).join("")}
    <path d="M100 100 V54 M100 100 L96 62" stroke="#f5c04a" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#ff6b6b"/>`,
  firework: `${Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const c = ["#f5c04a", "#ff6b6b", "#4ecdc4"][i % 3];
      return `<line x1="${(100 + Math.cos(a) * 26).toFixed(1)}" y1="${(100 + Math.sin(a) * 26).toFixed(1)}" x2="${(100 + Math.cos(a) * 78).toFixed(1)}" y2="${(100 + Math.sin(a) * 78).toFixed(1)}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    }).join("")}<circle cx="100" cy="100" r="14" fill="#ffffff"/>`,
  "year-2027": `<rect x="18" y="58" width="164" height="84" rx="20" fill="#0d0d14" stroke="#f5c04a" stroke-width="6"/>
    <text x="100" y="120" font-family="Georgia, serif" font-size="52" font-weight="bold" fill="#f5c04a" text-anchor="middle">2027</text>
    <path d="${sparklePath(170, 54, 18)}" fill="#ffffff"/>`,
};

/** Frame-sticker artwork by id, as ready-to-load image URLs */
export const FRAME_STICKERS = Object.fromEntries(
  Object.entries(ART).map(([id, art]) => [id, svgUrl(diecut(art))])
);
