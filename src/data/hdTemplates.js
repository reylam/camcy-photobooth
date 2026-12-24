// Full-HD (1920×1080) Christmas frames, drawn in code.
// Backgrounds are SVG; titles are editable text drawn by the editor.
import { svgDoc, svgUrl, seededRandom, sparklePath, HOLLY_LEAF } from "../art/svg";

const W = 1920;
const H = 1080;
const YEAR = new Date().getFullYear();
const MAT = 16; // photo border width

/* ---------- Layouts ---------- */

const row = (count, w, h, gap, y) => {
  const x0 = (W - (count * w + (count - 1) * gap)) / 2;
  return Array.from({ length: count }, (_, i) => ({
    x: x0 + i * (w + gap),
    y,
    width: w,
    height: h,
  }));
};

const LAYOUTS = {
  2: {
    slots: row(2, 780, 585, 60, 285),
    title: { x: 0, y: 100, width: W, fontSize: 112 },
    subtitle: { x: 0, y: 935, width: W },
    logo: { x: 1720, y: 880, size: 120 },
    date: { x: 150, y: 912 },
    multiline: false,
  },
  3: {
    slots: row(3, 560, 420, 40, 320),
    title: { x: 0, y: 118, width: W, fontSize: 112 },
    subtitle: { x: 0, y: 860, width: W },
    logo: { x: 1720, y: 880, size: 120 },
    date: { x: 80, y: 900 },
    multiline: false,
  },
  4: {
    slots: [
      { x: 100, y: 100, width: 560, height: 420 },
      { x: 700, y: 100, width: 560, height: 420 },
      { x: 100, y: 560, width: 560, height: 420 },
      { x: 700, y: 560, width: 560, height: 420 },
    ],
    title: { x: 1300, y: 280, width: 540, fontSize: 132, lineHeight: 1 },
    subtitle: { x: 1300, y: 600, width: 540 },
    logo: { x: 1505, y: 720, size: 130 },
    date: { x: 1408, y: 880 },
    multiline: true,
  },
};

/* ---------- Shared SVG pieces ---------- */

const mats = (slots, color) =>
  `<defs><filter id="mat" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity="0.35"/></filter></defs>
  <g filter="url(#mat)">${slots
    .map(
      (s) =>
        `<rect x="${s.x - MAT}" y="${s.y - MAT}" width="${s.width + MAT * 2}" height="${s.height + MAT * 2}" rx="6" fill="${color}"/>`
    )
    .join("")}</g>`;

const vignette = (opacity) =>
  `<defs><radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${opacity}"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>`;

const snowDots = (seed, count) => {
  const rand = seededRandom(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    out += `<circle cx="${(rand() * W).toFixed(0)}" cy="${(rand() * H).toFixed(0)}" r="${(2 + rand() * 6).toFixed(1)}" fill="#ffffff" opacity="${(0.12 + rand() * 0.4).toFixed(2)}"/>`;
  }
  return out;
};

const snowflake = (x, y, size, rotation, color, opacity) =>
  `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${size / 100})" stroke="${color}" stroke-width="9" stroke-linecap="round" fill="none" opacity="${opacity}">${[0, 60, 120, 180, 240, 300]
    .map((r) => `<g transform="rotate(${r})"><path d="M0 0 V-46 M0 -26 L-14 -38 M0 -26 L14 -38"/></g>`)
    .join("")}</g>`;

const hollyCluster = (x, y, scale, rotation) =>
  `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})">
    <g transform="rotate(-150)"><path d="${HOLLY_LEAF}" fill="#1f6b3a" transform="scale(1.3)"/></g>
    <g transform="rotate(-30)"><path d="${HOLLY_LEAF}" fill="#2a8048" transform="scale(1.3)"/></g>
    <g transform="rotate(90)"><path d="${HOLLY_LEAF}" fill="#24733f" transform="scale(1.1)"/></g>
    <circle cx="-12" cy="4" r="15" fill="#d1232b"/><circle cx="12" cy="6" r="15" fill="#e0313a"/><circle cx="0" cy="-14" r="15" fill="#c21d25"/>
    <circle cx="-5" cy="-19" r="4" fill="#fff" opacity="0.7"/>
  </g>`;

const garland = (y, sag, colors) => {
  let out = `<defs><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter></defs>`;
  let bulb = 0;
  [
    [0, W / 2],
    [W / 2, W],
  ].forEach(([x0, x1]) => {
    const cx = (x0 + x1) / 2;
    const cy = y + sag;
    out += `<path d="M${x0} ${y} Q${cx} ${cy} ${x1} ${y}" fill="none" stroke="#0a1711" stroke-width="5"/>`;
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const bx = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const by = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * y;
      const c = colors[bulb++ % colors.length];
      out += `<ellipse cx="${bx.toFixed(0)}" cy="${(by + 22).toFixed(0)}" rx="16" ry="22" fill="${c}" opacity="0.7" filter="url(#glow)"/>
        <rect x="${(bx - 7).toFixed(0)}" y="${(by - 2).toFixed(0)}" width="14" height="12" rx="2" fill="#3a3a3a"/>
        <ellipse cx="${bx.toFixed(0)}" cy="${(by + 22).toFixed(0)}" rx="10" ry="15" fill="${c}"/>`;
    }
  });
  return out;
};

/* ---------- Themes ---------- */

const THEMES = [
  {
    id: "candy",
    name: "Candy Cane",
    titles: ["Merry Christmas", "Merry\nChristmas"],
    titleColor: "#f2e8d5",
    subtitleColor: "#f7d7cf",
    mat: "#f2e8d5",
    background: () => `
      <defs><pattern id="stripes" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="28" height="56" fill="#ffffff"/><rect x="28" width="28" height="56" fill="#c8322f"/>
      </pattern></defs>
      <rect width="${W}" height="${H}" fill="#b3201f"/>
      ${vignette(0.3)}
      ${snowDots(7, 220)}
      <rect width="${W}" height="30" fill="url(#stripes)"/>
      <rect y="${H - 30}" width="${W}" height="30" fill="url(#stripes)"/>
      <rect x="40" y="58" width="${W - 80}" height="${H - 116}" rx="18" fill="none" stroke="#f2e8d5" stroke-width="3" opacity="0.45"/>`,
  },
  {
    id: "pine",
    name: "Pine Night",
    titles: ["Season's Greetings", "Season's\nGreetings"],
    titleColor: "#f2c14e",
    subtitleColor: "#e9dcb6",
    mat: "#f2e8d5",
    background: () => {
      const rand = seededRandom(11);
      let sparkles = "";
      for (let i = 0; i < 90; i++) {
        sparkles += `<path d="${sparklePath((rand() * W).toFixed(0), (120 + rand() * (H - 120)).toFixed(0), (4 + rand() * 12).toFixed(1))}" fill="#e9c46a" opacity="${(0.25 + rand() * 0.6).toFixed(2)}"/>`;
      }
      let trees = "";
      for (let x = -40; x < W + 40; x += 70 + Math.round(rand() * 40)) {
        const h = 60 + rand() * 90;
        trees += `<path d="M${x} ${H} L${x + 45} ${(H - h).toFixed(0)} L${x + 90} ${H} Z" fill="${rand() > 0.5 ? "#0b2018" : "#123426"}"/>`;
      }
      return `
        <rect width="${W}" height="${H}" fill="#0f2a1f"/>
        ${vignette(0.45)}
        ${sparkles}
        ${trees}
        ${garland(4, 70, ["#ff4d4d", "#ffd34d", "#4dd2ff", "#6dff8a", "#ff7ae0"])}`;
    },
  },
  {
    id: "snow",
    name: "Snow Day",
    titles: ["Let it Snow", "Let it\nSnow"],
    titleColor: "#15110e",
    subtitleColor: "#c8322f",
    mat: "#ffffff",
    background: () => {
      const rand = seededRandom(23);
      let flakes = "";
      for (let i = 0; i < 46; i++) {
        flakes += snowflake(
          (rand() * W).toFixed(0),
          (rand() * H).toFixed(0),
          (14 + rand() * 40).toFixed(0),
          (rand() * 60).toFixed(0),
          "#9cc4e6",
          (0.45 + rand() * 0.45).toFixed(2)
        );
      }
      return `
        <rect width="${W}" height="${H}" fill="#f2e8d5"/>
        ${flakes}
        <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="14" fill="none" stroke="#c8322f" stroke-width="6"/>
        <rect x="46" y="46" width="${W - 92}" height="${H - 92}" rx="10" fill="none" stroke="#2f8f52" stroke-width="3"/>
        ${hollyCluster(74, 74, 1.5, 0)}
        ${hollyCluster(W - 74, H - 74, 1.5, 180)}`;
    },
  },
];

/* ---------- Build ---------- */

const build = (theme, count) => {
  const layout = LAYOUTS[count];
  const svg = svgDoc(
    `0 0 ${W} ${H}`,
    theme.background() + mats(layout.slots, theme.mat),
    W,
    H
  );

  return {
    id: `hd-${theme.id}-${count}`,
    name: `${theme.name} HD`,
    image: svgUrl(svg),
    photoCount: count,
    featured: true,
    dimensions: { width: W, height: H },
    photoPositions: layout.slots,
    logo: layout.logo,
    datePosition: layout.date,
    textOptions: [
      {
        id: "title",
        defaultText: theme.titles[layout.multiline ? 1 : 0],
        x: layout.title.x,
        y: layout.title.y,
        width: layout.title.width,
        align: "center",
        fontSize: layout.title.fontSize,
        lineHeight: layout.title.lineHeight ?? 1.1,
        fontFamily: "Fraunces",
        fontStyle: "italic 500",
        color: theme.titleColor,
      },
      {
        id: "subtitle",
        defaultText: layout.multiline
          ? `CAMCY BOOTH\nCHRISTMAS ${YEAR}`
          : `CAMCY BOOTH · CHRISTMAS ${YEAR}`,
        x: layout.subtitle.x,
        y: layout.subtitle.y,
        width: layout.subtitle.width,
        align: "center",
        fontSize: 26,
        lineHeight: 1.6,
        letterSpacing: 6,
        fontFamily: "JetBrains Mono",
        fontStyle: "500",
        color: theme.subtitleColor,
      },
    ],
  };
};

export const hdTemplates = THEMES.flatMap((theme) =>
  [2, 3, 4].map((count) => build(theme, count))
);
