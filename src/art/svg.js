// Helpers for the hand-drawn SVG artwork (stickers, face effects, frames).

export const svgUrl = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

export const svgDoc = (viewBox, inner, width, height) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}">${inner}</svg>`;

// Points of a star polygon, e.g. for <polygon points="...">
export const starPoints = (cx, cy, outer, inner, points = 5, rotation = -90) =>
  Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rotation + (i * 180) / points) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// 4-point sparkle path centred on (cx, cy)
export const sparklePath = (cx, cy, r) =>
  `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r}Z`;

// Holly leaf pointing along +x, length 70
export const HOLLY_LEAF =
  "M0 0 C8 -12 18 -6 26 -15 C29 -6 38 -4 47 -13 C49 -4 60 -1 70 0 C60 1 49 4 47 13 C38 4 29 6 26 15 C18 6 8 12 0 0Z";

// Deterministic pseudo-random numbers so generated art looks the same every time
export const seededRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// Wraps art drawn in a 200×200 box in a die-cut sticker look:
// a rounded white border following the shape plus a soft drop shadow.
export const diecut = (inner, size = 512) =>
  svgDoc(
    "0 0 200 200",
    `<defs><filter id="diecut" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/>
      <feGaussianBlur in="d" stdDeviation="3.5"/>
      <feComponentTransfer result="grown"><feFuncA type="linear" slope="9" intercept="-1"/></feComponentTransfer>
      <feGaussianBlur in="grown" stdDeviation="3" result="blur"/>
      <feOffset in="blur" dy="3" result="shadowShape"/>
      <feFlood flood-color="#000" flood-opacity="0.3"/>
      <feComposite in2="shadowShape" operator="in" result="shadow"/>
      <feFlood flood-color="#ffffff"/>
      <feComposite in2="grown" operator="in" result="outline"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter></defs>
    <g filter="url(#diecut)">${inner}</g>`,
    size,
    size
  );
