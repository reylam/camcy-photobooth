// Frames designed in Canva ("Camcy Booth – frame templates") and exported as PNG.
// Title, logo and decorations are baked into the image; only photos and the
// date stamp are drawn on top. Slot rectangles were measured from the exports.
import creamV2 from "../assets/canva/cream_v2.png";
import creamV3 from "../assets/canva/cream_v3.png";
import creamV4 from "../assets/canva/cream_v4.png";
import midnightV2 from "../assets/canva/midnight_v2.png";
import midnightV3 from "../assets/canva/midnight_v3.png";
import midnightV4 from "../assets/canva/midnight_v4.png";
import midnightH2 from "../assets/canva/midnight_h2.png";
import midnightH3 from "../assets/canva/midnight_h3.png";
import midnightH4 from "../assets/canva/midnight_h4.png";

const PORTRAIT = { width: 1080, height: 1920 };
const LANDSCAPE = { width: 1920, height: 1080 };

const slot = (x, y, width, height) => ({ x, y, width, height });

// Vertical layouts are shared by both themes
const V_SLOTS = {
  2: [slot(80, 160, 920, 690), slot(80, 890, 920, 690)],
  3: [slot(220, 165, 640, 480), slot(220, 675, 640, 480), slot(220, 1185, 640, 480)],
  4: [
    slot(75, 180, 450, 600),
    slot(555, 180, 450, 600),
    slot(75, 810, 450, 600),
    slot(555, 810, 450, 600),
  ],
};

const H_SLOTS = {
  2: [slot(150, 250, 780, 585), slot(990, 250, 780, 585)],
  3: [slot(110, 290, 540, 405), slot(690, 290, 540, 405), slot(1270, 290, 540, 405)],
  4: [
    slot(110, 120, 520, 390),
    slot(660, 120, 520, 390),
    slot(110, 540, 520, 390),
    slot(660, 540, 520, 390),
  ],
};

const frame = (id, name, image, count, dimensions, photoPositions, datePosition) => ({
  id,
  name,
  image,
  photoCount: count,
  priority: 3, // shown before the code-drawn HD frames
  dimensions,
  photoPositions,
  logo: null, // already in the artwork
  datePosition,
  textOptions: [],
});

export const canvaTemplates = [
  frame("canva-cream-v2", "Cream Grid", creamV2, 2, PORTRAIT, V_SLOTS[2], { x: 676, y: 28 }),
  frame("canva-cream-v3", "Cream Grid", creamV3, 3, PORTRAIT, V_SLOTS[3], { x: 676, y: 28 }),
  frame("canva-cream-v4", "Cream Grid", creamV4, 4, PORTRAIT, V_SLOTS[4], { x: 676, y: 28 }),
  frame("canva-midnight-v2", "Midnight Pine", midnightV2, 2, PORTRAIT, V_SLOTS[2], { x: 686, y: 46 }),
  frame("canva-midnight-v3", "Midnight Pine", midnightV3, 3, PORTRAIT, V_SLOTS[3], { x: 686, y: 46 }),
  frame("canva-midnight-v4", "Midnight Pine", midnightV4, 4, PORTRAIT, V_SLOTS[4], { x: 686, y: 46 }),
  frame("canva-midnight-h2", "Midnight Pine", midnightH2, 2, LANDSCAPE, H_SLOTS[2], { x: 1446, y: 890 }),
  frame("canva-midnight-h3", "Midnight Pine", midnightH3, 3, LANDSCAPE, H_SLOTS[3], { x: 1486, y: 870 }),
  frame("canva-midnight-h4", "Midnight Pine", midnightH4, 4, LANDSCAPE, H_SLOTS[4], { x: 1363, y: 880 }),
];
