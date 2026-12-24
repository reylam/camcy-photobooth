// Frames designed in Canva ("Camcy Booth – frame templates") and exported as PNG.
// Generated from the Canva layouts: title is centred at the top, the date
// stamp sits in the middle band (between photos 1–2 for 2 photos, 2–3 for 3
// and 4 photos, under the row for landscape frames) and the logo is baked in
// at the bottom. Each frame also offers a few optional "frame stickers".
import { STICKERS } from "../art/stickers";
import { FRAME_STICKERS } from "../art/frameStickers";

import cream2 from "../assets/canva/cream_2.png";
import midnight2 from "../assets/canva/midnight_2.png";
import frost2 from "../assets/canva/frost_2.png";
import ribbon2 from "../assets/canva/ribbon_2.png";
import navy2 from "../assets/canva/navy_2.png";
import mint2 from "../assets/canva/mint_2.png";
import berry2 from "../assets/canva/berry_2.png";
import gold2 from "../assets/canva/gold_2.png";
import snow2 from "../assets/canva/snow_2.png";
import plum2 from "../assets/canva/plum_2.png";
import ginger2 from "../assets/canva/ginger_2.png";
import pine2 from "../assets/canva/pine_2.png";
import ribbon2b from "../assets/canva/ribbon_2b.png";
import candy2 from "../assets/canva/candy_2.png";
import cream3 from "../assets/canva/cream_3.png";
import midnight3 from "../assets/canva/midnight_3.png";
import candy3 from "../assets/canva/candy_3.png";
import pine3 from "../assets/canva/pine_3.png";
import film3 from "../assets/canva/film_3.png";
import navy3 from "../assets/canva/navy_3.png";
import berry3 from "../assets/canva/berry_3.png";
import mint3 from "../assets/canva/mint_3.png";
import plum3 from "../assets/canva/plum_3.png";
import booth4 from "../assets/canva/booth_4.png";
import cream4 from "../assets/canva/cream_4.png";
import pine4 from "../assets/canva/pine_4.png";
import navy4 from "../assets/canva/navy_4.png";
import berry4 from "../assets/canva/berry_4.png";
import snow4 from "../assets/canva/snow_4.png";
import advent4 from "../assets/canva/advent_4.png";
import mint4 from "../assets/canva/mint_4.png";
import plum4 from "../assets/canva/plum_4.png";
import frost4 from "../assets/canva/frost_4.png";
import ginger4 from "../assets/canva/ginger_4.png";
import gold4 from "../assets/canva/gold_4.png";
import candy4 from "../assets/canva/candy_4.png";
import film4 from "../assets/canva/film_4.png";
import midnightH2 from "../assets/canva/midnight_h2.png";
import navyH2 from "../assets/canva/navy_h2.png";
import candyH2 from "../assets/canva/candy_h2.png";
import midnightH3 from "../assets/canva/midnight_h3.png";
import ribbonH3 from "../assets/canva/ribbon_h3.png";
import frostH3 from "../assets/canva/frost_h3.png";
import goldH3 from "../assets/canva/gold_h3.png";
import candyH3 from "../assets/canva/candy_h3.png";
import pineH3 from "../assets/canva/pine_h3.png";
import creamH3 from "../assets/canva/cream_h3.png";
import midnightH4 from "../assets/canva/midnight_h4.png";
import ribbonH4 from "../assets/canva/ribbon_h4.png";
import pineH4 from "../assets/canva/pine_h4.png";
import frostH4 from "../assets/canva/frost_h4.png";
import goldH4 from "../assets/canva/gold_h4.png";
import plumH4 from "../assets/canva/plum_h4.png";
import cabin2 from "../assets/canva/cabin_2.png";
import cabin3 from "../assets/canva/cabin_3.png";
import cabin4 from "../assets/canva/cabin_4.png";
import gingerbread2 from "../assets/canva/gingerbread_2.png";
import gingerbread3 from "../assets/canva/gingerbread_3.png";
import gingerbread4 from "../assets/canva/gingerbread_4.png";
import nutcracker2 from "../assets/canva/nutcracker_2.png";
import nutcracker3 from "../assets/canva/nutcracker_3.png";
import nutcracker4 from "../assets/canva/nutcracker_4.png";
import northpole2 from "../assets/canva/northpole_2.png";
import northpole3 from "../assets/canva/northpole_3.png";
import northpole4 from "../assets/canva/northpole_4.png";
import workshop2 from "../assets/canva/workshop_2.png";
import workshop3 from "../assets/canva/workshop_3.png";
import workshop4 from "../assets/canva/workshop_4.png";
import peppermint2 from "../assets/canva/peppermint_2.png";
import peppermint3 from "../assets/canva/peppermint_3.png";
import peppermint4 from "../assets/canva/peppermint_4.png";
import starry2 from "../assets/canva/starry_2.png";
import starry3 from "../assets/canva/starry_3.png";
import starry4 from "../assets/canva/starry_4.png";
import hollyberry2 from "../assets/canva/hollyberry_2.png";
import hollyberry3 from "../assets/canva/hollyberry_3.png";
import hollyberry4 from "../assets/canva/hollyberry_4.png";
import snowglobe2 from "../assets/canva/snowglobe_2.png";
import snowglobe3 from "../assets/canva/snowglobe_3.png";
import snowglobe4 from "../assets/canva/snowglobe_4.png";
import noel2 from "../assets/canva/noel_2.png";
import noel3 from "../assets/canva/noel_3.png";
import noel4 from "../assets/canva/noel_4.png";
import paper2 from "../assets/canva/paper_2.png";
import paper3 from "../assets/canva/paper_3.png";
import paper4 from "../assets/canva/paper_4.png";
import sage2 from "../assets/canva/sage_2.png";
import sage3 from "../assets/canva/sage_3.png";
import sage4 from "../assets/canva/sage_4.png";
import strawberry2 from "../assets/canva/strawberry_2.png";
import strawberry3 from "../assets/canva/strawberry_3.png";
import strawberry4 from "../assets/canva/strawberry_4.png";
import cloud2 from "../assets/canva/cloud_2.png";
import cloud3 from "../assets/canva/cloud_3.png";
import cloud4 from "../assets/canva/cloud_4.png";
import retro2 from "../assets/canva/retro_2.png";
import retro3 from "../assets/canva/retro_3.png";
import retro4 from "../assets/canva/retro_4.png";
import diary2 from "../assets/canva/diary_2.png";
import diary3 from "../assets/canva/diary_3.png";
import diary4 from "../assets/canva/diary_4.png";
import deco2 from "../assets/canva/deco_2.png";
import deco3 from "../assets/canva/deco_3.png";
import deco4 from "../assets/canva/deco_4.png";
import marble2 from "../assets/canva/marble_2.png";
import marble3 from "../assets/canva/marble_3.png";
import marble4 from "../assets/canva/marble_4.png";
import pop2 from "../assets/canva/pop_2.png";
import pop3 from "../assets/canva/pop_3.png";
import pop4 from "../assets/canva/pop_4.png";
import arcade2 from "../assets/canva/arcade_2.png";
import arcade3 from "../assets/canva/arcade_3.png";
import arcade4 from "../assets/canva/arcade_4.png";
import birthday2 from "../assets/canva/birthday_2.png";
import birthday3 from "../assets/canva/birthday_3.png";
import birthday4 from "../assets/canva/birthday_4.png";
import newyear2 from "../assets/canva/newyear_2.png";
import newyear3 from "../assets/canva/newyear_3.png";
import newyear4 from "../assets/canva/newyear_4.png";

const PORTRAIT = { width: 1080, height: 1920 };
const LANDSCAPE = { width: 1920, height: 1080 };

const slot = (x, y, width, height) => ({ x, y, width, height });
const at = (x, y) => ({ x, y });

const XMAS = Object.fromEntries(STICKERS.map((s) => [s.id, s.src]));
const FRAME = FRAME_STICKERS;
// An optional sticker on the frame (toggled under "Frame stickers")
const a = (set, id, x, y, size) => ({ id, image: set[id], preview: set[id], x, y, width: size, height: size });

// Photo mat baked into the artwork around each slot, by slot size (layout).
// Photo styles other than "Original" cover it with their own card.
const pad = (top, right, bottom, left) => ({ top, right, bottom, left });
const MAT = pad(14, 14, 14, 14);
const OUTLINE = pad(12, 12, 12, 12); // thin line or film frame around the photo
const SLOT_PADS = {
  "800x600": pad(20, 20, 20, 20),
  "720x540": pad(30, 30, 96, 30), // polaroid
  "480x360": pad(24, 24, 80, 24), // polaroid
  "940x560": OUTLINE,
  "880x420": OUTLINE,
  "660x322": OUTLINE,
  "600x322": OUTLINE,
};
const slotPad = ({ width, height }) => SLOT_PADS[`${width}x${height}`] ?? MAT;

// Themes that open with their own photo style (see src/utils/photoStyles.js);
// the rest start as designed. Users can still switch under "Photo style".
const THEME_STYLES = {
  polaroid: ["snow", "workshop", "strawberry", "pop", "birthday"],
  scrapbook: ["cabin", "diary", "paper", "retro"],
  arch: ["noel", "deco", "marble", "sage", "nutcracker", "hollyberry"],
  stitched: ["gingerbread", "ginger", "cloud", "peppermint"],
};
const photoStyleFor = (id) =>
  Object.keys(THEME_STYLES).find((style) => THEME_STYLES[style].includes(id.split("-")[0])) ??
  "original";

// `matPad` overrides the size lookup (re-arranged layouts have their own slot sizes)
const frame = (id, name, image, christmas, dimensions, photoPositions, datePosition, assets, matPad) => ({
  id: `canva-${id}`,
  name,
  image,
  photoCount: photoPositions.length,
  priority: 3, // shown before the code-drawn HD frames
  christmas,
  dimensions,
  photoPositions,
  slotPad: matPad ?? slotPad(photoPositions[0]),
  photoStyle: photoStyleFor(id),
  logo: null, // already in the artwork
  datePosition,
  textOptions: [],
  assets,
});

const v = (id, name, image, christmas, slots, date, assets, matPad) =>
  frame(id, name, image, christmas, PORTRAIT, slots, date, assets, matPad);
const h = (id, name, image, christmas, slots, date, assets) => frame(id, name, image, christmas, LANDSCAPE, slots, date, assets);

export const canvaTemplates = [
  v("cream-2", "Merry & Bright", cream2, true, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(XMAS, "holly", 35, 198, 150), a(XMAS, "gift", 895, 1668, 150), a(XMAS, "star", 220, 943, 130), a(XMAS, "candy-cane", 730, 943, 130)]),
  v("midnight-2", "Holly Jolly", midnight2, true, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(XMAS, "ornament", 85, 253, 150), a(XMAS, "star", 845, 1613, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "snowflake", 730, 943, 130)]),
  v("frost-2", "Frosty Window", frost2, true, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(XMAS, "snowflake", 15, 298, 150), a(XMAS, "snowman", 915, 1568, 150), a(XMAS, "penguin", 220, 943, 130), a(XMAS, "polar-bear", 730, 943, 130)]),
  v("ribbon-2", "Red Ribbon", ribbon2, true, [slot(180, 295, 720, 540), slot(180, 1115, 720, 540)], at(378, 956), [a(XMAS, "gift", 125, 240, 150), a(XMAS, "bells", 805, 1560, 150), a(XMAS, "santa-hat", 220, 943, 130), a(XMAS, "merry-xmas", 730, 943, 130)]),
  v("navy-2", "Silent Night", navy2, true, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(XMAS, "star", 35, 198, 150), a(XMAS, "snowflake", 895, 1668, 150), a(XMAS, "reindeer", 220, 943, 130), a(XMAS, "sleigh", 730, 943, 130)]),
  v("mint-2", "Deck the Halls", mint2, true, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(XMAS, "holly", 85, 253, 150), a(XMAS, "wreath", 845, 1613, 150), a(XMAS, "stocking", 220, 943, 130), a(XMAS, "candy-cane", 730, 943, 130)]),
  v("berry-2", "Joy to the World", berry2, true, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(XMAS, "bells", 15, 298, 150), a(XMAS, "ornament", 915, 1568, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "holly", 730, 943, 130)]),
  v("gold-2", "Golden Night", gold2, true, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(XMAS, "star", 35, 198, 150), a(XMAS, "bells", 895, 1668, 150), a(XMAS, "ornament", 220, 943, 130), a(XMAS, "merry-xmas", 730, 943, 130)]),
  v("snow-2", "Snow Day", snow2, true, [slot(180, 295, 720, 540), slot(180, 1115, 720, 540)], at(378, 956), [a(XMAS, "snowman", 125, 240, 150), a(XMAS, "snowflake", 805, 1560, 150), a(XMAS, "penguin", 220, 943, 130), a(XMAS, "polar-bear", 730, 943, 130)]),
  v("plum-2", "Sugar Plum", plum2, true, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(XMAS, "ornament", 85, 253, 150), a(XMAS, "star", 845, 1613, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "cocoa", 730, 943, 130)]),
  v("ginger-2", "Sweet Treats", ginger2, true, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(XMAS, "gingerbread", 15, 298, 150), a(XMAS, "gingerbread-house", 915, 1568, 150), a(XMAS, "candy-cane", 220, 943, 130), a(XMAS, "cocoa-mug", 730, 943, 130)]),
  v("pine-2", "O Tannenbaum", pine2, true, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(XMAS, "tree", 35, 198, 150), a(XMAS, "holly", 895, 1668, 150), a(XMAS, "star", 220, 943, 130), a(XMAS, "wreath", 730, 943, 130)]),
  v("ribbon-2b", "Make it Merry", ribbon2b, true, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(XMAS, "gift", 85, 253, 150), a(XMAS, "bells", 845, 1613, 150), a(XMAS, "santa-hat", 220, 943, 130), a(XMAS, "merry-xmas", 730, 943, 130)]),
  v("candy-2", "Sweet as Candy", candy2, true, [slot(180, 295, 720, 540), slot(180, 1115, 720, 540)], at(378, 956), [a(XMAS, "candy-cane", 125, 240, 150), a(XMAS, "gift", 805, 1560, 150), a(XMAS, "santa-hat", 220, 943, 130), a(XMAS, "ho-ho-ho", 730, 943, 130)]),
  v("cream-3", "Merry & Bright", cream3, true, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(XMAS, "holly", 195, 199, 150), a(XMAS, "gift", 735, 1667, 150), a(XMAS, "star", 220, 1181, 130), a(XMAS, "candy-cane", 730, 1181, 130)]),
  v("midnight-3", "Holly Jolly", midnight3, true, [slot(160, 254, 760, 436), slot(160, 730, 760, 436), slot(160, 1326, 760, 436)], at(378, 1194), [a(XMAS, "ornament", 105, 199, 150), a(XMAS, "star", 825, 1667, 150), a(XMAS, "bells", 220, 1181, 130), a(XMAS, "snowflake", 730, 1181, 130)]),
  v("candy-3", "Candy Cane", candy3, true, [slot(100, 266, 880, 420), slot(100, 730, 880, 420), slot(100, 1330, 880, 420)], at(378, 1188), [a(XMAS, "candy-cane", 45, 211, 150), a(XMAS, "gift", 885, 1655, 150), a(XMAS, "santa-hat", 220, 1175, 130), a(XMAS, "ho-ho-ho", 730, 1175, 130)]),
  v("pine-3", "Evergreen", pine3, true, [slot(300, 265, 480, 360), slot(300, 745, 480, 360), slot(300, 1335, 480, 360)], at(378, 1196), [a(XMAS, "tree", 245, 210, 150), a(XMAS, "holly", 685, 1600, 150), a(XMAS, "star", 220, 1183, 130), a(XMAS, "wreath", 730, 1183, 130)]),
  v("film-3", "Classic Film", film3, true, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(XMAS, "star", 195, 199, 150), a(XMAS, "santa-hat", 735, 1667, 150), a(XMAS, "ho-ho-ho", 220, 1181, 130), a(XMAS, "cocoa", 730, 1181, 130)]),
  v("navy-3", "Starry Night", navy3, true, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(XMAS, "star", 195, 199, 150), a(XMAS, "snowflake", 735, 1667, 150), a(XMAS, "reindeer", 220, 1181, 130), a(XMAS, "sleigh", 730, 1181, 130)]),
  v("berry-3", "Jingle Bells", berry3, true, [slot(160, 254, 760, 436), slot(160, 730, 760, 436), slot(160, 1326, 760, 436)], at(378, 1194), [a(XMAS, "bells", 105, 199, 150), a(XMAS, "ornament", 825, 1667, 150), a(XMAS, "gift", 220, 1181, 130), a(XMAS, "holly", 730, 1181, 130)]),
  v("mint-3", "Holly Days", mint3, true, [slot(100, 266, 880, 420), slot(100, 730, 880, 420), slot(100, 1330, 880, 420)], at(378, 1188), [a(XMAS, "holly", 45, 211, 150), a(XMAS, "wreath", 885, 1655, 150), a(XMAS, "stocking", 220, 1175, 130), a(XMAS, "candy-cane", 730, 1175, 130)]),
  v("plum-3", "Sugar Plum", plum3, true, [slot(300, 265, 480, 360), slot(300, 745, 480, 360), slot(300, 1335, 480, 360)], at(378, 1196), [a(XMAS, "ornament", 245, 210, 150), a(XMAS, "star", 685, 1600, 150), a(XMAS, "gift", 220, 1183, 130), a(XMAS, "cocoa", 730, 1183, 130)]),
  v("booth-4", "Photo Booth", booth4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "santa-hat", 205, 200, 150), a(XMAS, "merry-xmas", 725, 1666, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "star", 730, 943, 130)]),
  v("cream-4", "Merry & Bright", cream4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "holly", 270, 200, 150), a(XMAS, "gift", 660, 1666, 150), a(XMAS, "star", 220, 943, 130), a(XMAS, "candy-cane", 730, 943, 130)]),
  v("pine-4", "Holly Jolly", pine4, true, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(XMAS, "tree", 155, 200, 150), a(XMAS, "holly", 775, 1666, 150), a(XMAS, "star", 220, 943, 130), a(XMAS, "wreath", 730, 943, 130)]),
  v("navy-4", "Silent Night", navy4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "star", 205, 200, 150), a(XMAS, "snowflake", 725, 1666, 150), a(XMAS, "reindeer", 220, 943, 130), a(XMAS, "sleigh", 730, 943, 130)]),
  v("berry-4", "Jingle Bells", berry4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "bells", 270, 200, 150), a(XMAS, "ornament", 660, 1666, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "holly", 730, 943, 130)]),
  v("snow-4", "Let It Snow", snow4, true, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(XMAS, "snowman", 155, 200, 150), a(XMAS, "snowflake", 775, 1666, 150), a(XMAS, "penguin", 220, 943, 130), a(XMAS, "polar-bear", 730, 943, 130)]),
  v("advent-4", "Advent", advent4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "stocking", 205, 200, 150), a(XMAS, "wreath", 725, 1666, 150), a(XMAS, "star", 220, 943, 130), a(XMAS, "gift", 730, 943, 130)]),
  v("mint-4", "Deck the Halls", mint4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "holly", 270, 200, 150), a(XMAS, "wreath", 660, 1666, 150), a(XMAS, "stocking", 220, 943, 130), a(XMAS, "candy-cane", 730, 943, 130)]),
  v("plum-4", "Sugar Plum", plum4, true, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(XMAS, "ornament", 155, 200, 150), a(XMAS, "star", 775, 1666, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "cocoa", 730, 943, 130)]),
  v("frost-4", "Frosty", frost4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "snowflake", 205, 200, 150), a(XMAS, "snowman", 725, 1666, 150), a(XMAS, "penguin", 220, 943, 130), a(XMAS, "polar-bear", 730, 943, 130)]),
  v("ginger-4", "Sweet Treats", ginger4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "gingerbread", 270, 200, 150), a(XMAS, "gingerbread-house", 660, 1666, 150), a(XMAS, "candy-cane", 220, 943, 130), a(XMAS, "cocoa-mug", 730, 943, 130)]),
  v("gold-4", "Golden Night", gold4, true, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(XMAS, "star", 155, 200, 150), a(XMAS, "bells", 775, 1666, 150), a(XMAS, "ornament", 220, 943, 130), a(XMAS, "merry-xmas", 730, 943, 130)]),
  v("candy-4", "Peppermint", candy4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "candy-cane", 205, 200, 150), a(XMAS, "gift", 725, 1666, 150), a(XMAS, "santa-hat", 220, 943, 130), a(XMAS, "ho-ho-ho", 730, 943, 130)]),
  v("film-4", "Camcy 400", film4, true, [slot(240, 255, 600, 322), slot(240, 611, 600, 322), slot(240, 1083, 600, 322), slot(240, 1439, 600, 322)], at(378, 956), [a(XMAS, "star", 185, 200, 150), a(XMAS, "santa-hat", 745, 1666, 150), a(XMAS, "ho-ho-ho", 220, 943, 130), a(XMAS, "cocoa", 730, 943, 130)]),
  h("midnight-h2", "Holly Jolly", midnightH2, true, [slot(165, 235, 760, 570), slot(995, 235, 760, 570)], at(798, 849), [a(XMAS, "ornament", 110, 180, 150), a(XMAS, "star", 1660, 710, 150), a(XMAS, "bells", 640, 836, 130), a(XMAS, "snowflake", 1150, 836, 130)]),
  h("navy-h2", "Silent Night", navyH2, true, [slot(165, 235, 760, 570), slot(995, 235, 760, 570)], at(798, 849), [a(XMAS, "star", 110, 180, 150), a(XMAS, "snowflake", 1660, 710, 150), a(XMAS, "reindeer", 640, 836, 130), a(XMAS, "sleigh", 1150, 836, 130)]),
  h("candy-h2", "Candy Cane Lane", candyH2, true, [slot(165, 235, 760, 570), slot(995, 235, 760, 570)], at(798, 849), [a(XMAS, "candy-cane", 110, 180, 150), a(XMAS, "gift", 1660, 710, 150), a(XMAS, "santa-hat", 640, 836, 130), a(XMAS, "ho-ho-ho", 1150, 836, 130)]),
  h("midnight-h3", "Holly Jolly", midnightH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "ornament", 25, 215, 150), a(XMAS, "star", 1745, 595, 150), a(XMAS, "bells", 640, 721, 130), a(XMAS, "snowflake", 1150, 721, 130)]),
  h("ribbon-h3", "Merry Christmas", ribbonH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "gift", 25, 215, 150), a(XMAS, "bells", 1745, 595, 150), a(XMAS, "santa-hat", 640, 721, 130), a(XMAS, "merry-xmas", 1150, 721, 130)]),
  h("frost-h3", "Let It Snow", frostH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "snowflake", 25, 215, 150), a(XMAS, "snowman", 1745, 595, 150), a(XMAS, "penguin", 640, 721, 130), a(XMAS, "polar-bear", 1150, 721, 130)]),
  h("gold-h3", "Golden Hour", goldH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "star", 25, 215, 150), a(XMAS, "bells", 1745, 595, 150), a(XMAS, "ornament", 640, 721, 130), a(XMAS, "merry-xmas", 1150, 721, 130)]),
  h("candy-h3", "Sweet as Candy", candyH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "candy-cane", 25, 215, 150), a(XMAS, "gift", 1745, 595, 150), a(XMAS, "santa-hat", 640, 721, 130), a(XMAS, "ho-ho-ho", 1150, 721, 130)]),
  h("pine-h3", "Evergreen", pineH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "tree", 25, 215, 150), a(XMAS, "holly", 1745, 595, 150), a(XMAS, "star", 640, 721, 130), a(XMAS, "wreath", 1150, 721, 130)]),
  h("cream-h3", "Merry & Bright", creamH3, true, [slot(80, 270, 560, 420), slot(680, 270, 560, 420), slot(1280, 270, 560, 420)], at(798, 734), [a(XMAS, "holly", 25, 215, 150), a(XMAS, "gift", 1745, 595, 150), a(XMAS, "star", 640, 721, 130), a(XMAS, "candy-cane", 1150, 721, 130)]),
  h("midnight-h4", "Holly Jolly", midnightH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "ornament", 11, 245, 150), a(XMAS, "star", 1759, 520, 150), a(XMAS, "bells", 640, 646, 130), a(XMAS, "snowflake", 1150, 646, 130)]),
  h("ribbon-h4", "Merry Christmas", ribbonH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "gift", 11, 245, 150), a(XMAS, "bells", 1759, 520, 150), a(XMAS, "santa-hat", 640, 646, 130), a(XMAS, "merry-xmas", 1150, 646, 130)]),
  h("pine-h4", "Holly Jolly", pineH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "tree", 11, 245, 150), a(XMAS, "holly", 1759, 520, 150), a(XMAS, "star", 640, 646, 130), a(XMAS, "wreath", 1150, 646, 130)]),
  h("frost-h4", "Winter Wonderland", frostH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "snowflake", 11, 245, 150), a(XMAS, "snowman", 1759, 520, 150), a(XMAS, "penguin", 640, 646, 130), a(XMAS, "polar-bear", 1150, 646, 130)]),
  h("gold-h4", "Golden Hour", goldH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "star", 11, 245, 150), a(XMAS, "bells", 1759, 520, 150), a(XMAS, "ornament", 640, 646, 130), a(XMAS, "merry-xmas", 1150, 646, 130)]),
  h("plum-h4", "Sugar Plum", plumH4, true, [slot(66, 300, 420, 315), slot(522, 300, 420, 315), slot(978, 300, 420, 315), slot(1434, 300, 420, 315)], at(798, 659), [a(XMAS, "ornament", 11, 245, 150), a(XMAS, "star", 1759, 520, 150), a(XMAS, "gift", 640, 646, 130), a(XMAS, "cocoa", 1150, 646, 130)]),
  v("cabin-2", "Cozy Cabin", cabin2, true, [slot(84, 338, 780, 585), slot(216, 1093, 780, 585)], at(378, 956), [a(XMAS, "cocoa-mug", 29, 283, 150), a(XMAS, "wreath", 901, 1583, 150), a(XMAS, "tree", 220, 943, 130), a(XMAS, "stocking", 730, 943, 130)], MAT),
  v("cabin-3", "Cozy Cabin", cabin3, true, [slot(90, 268, 900, 520), slot(74, 828, 640, 380), slot(366, 1368, 640, 380)], at(378, 1236), [a(XMAS, "cocoa-mug", 35, 213, 150), a(XMAS, "wreath", 911, 1653, 150), a(XMAS, "tree", 220, 1223, 130), a(XMAS, "stocking", 730, 1223, 130)], MAT),
  v("cabin-4", "Cozy Cabin", cabin4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "cocoa-mug", 205, 200, 150), a(XMAS, "wreath", 725, 1666, 150), a(XMAS, "tree", 220, 943, 130), a(XMAS, "stocking", 730, 943, 130)]),
  v("gingerbread-2", "Gingerbread Lane", gingerbread2, true, [slot(80, 373, 860, 620), slot(400, 1193, 600, 450)], at(378, 1041), [a(XMAS, "gingerbread", 25, 318, 150), a(XMAS, "gingerbread-house", 905, 1548, 150), a(XMAS, "candy-cane", 220, 1028, 130), a(XMAS, "gift", 730, 1028, 130)], pad(20, 20, 20, 20)),
  v("gingerbread-3", "Gingerbread Lane", gingerbread3, true, [slot(160, 254, 760, 436), slot(160, 730, 760, 436), slot(160, 1326, 760, 436)], at(378, 1194), [a(XMAS, "gingerbread", 105, 199, 150), a(XMAS, "gingerbread-house", 825, 1667, 150), a(XMAS, "candy-cane", 220, 1181, 130), a(XMAS, "gift", 730, 1181, 130)]),
  v("gingerbread-4", "Gingerbread Lane", gingerbread4, true, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(XMAS, "gingerbread", 29, 200, 150), a(XMAS, "gingerbread-house", 901, 1666, 150), a(XMAS, "candy-cane", 220, 943, 130), a(XMAS, "gift", 730, 943, 130)], MAT),
  v("nutcracker-2", "Nutcracker", nutcracker2, true, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(XMAS, "star", 15, 298, 150), a(XMAS, "ornament", 915, 1568, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "tree", 730, 943, 130)]),
  v("nutcracker-3", "Nutcracker", nutcracker3, true, [slot(82, 251, 660, 430), slot(338, 725, 660, 430), slot(82, 1335, 660, 430)], at(378, 1193), [a(XMAS, "star", 27, 196, 150), a(XMAS, "ornament", 647, 1670, 150), a(XMAS, "bells", 220, 1180, 130), a(XMAS, "tree", 730, 1180, 130)], OUTLINE),
  v("nutcracker-4", "Nutcracker", nutcracker4, true, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(XMAS, "star", 155, 200, 150), a(XMAS, "ornament", 775, 1666, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "tree", 730, 943, 130)]),
  v("northpole-2", "North Pole", northpole2, true, [slot(100, 355, 640, 480), slot(340, 1115, 640, 480)], at(378, 956), [a(XMAS, "polar-bear", 45, 300, 150), a(XMAS, "penguin", 885, 1500, 150), a(XMAS, "snowflake", 220, 943, 130), a(XMAS, "sleigh", 730, 943, 130)], pad(30, 30, 96, 30)),
  v("northpole-3", "North Pole", northpole3, true, [slot(300, 265, 480, 360), slot(300, 745, 480, 360), slot(300, 1335, 480, 360)], at(378, 1196), [a(XMAS, "polar-bear", 245, 210, 150), a(XMAS, "penguin", 685, 1600, 150), a(XMAS, "snowflake", 220, 1183, 130), a(XMAS, "sleigh", 730, 1183, 130)]),
  v("northpole-4", "North Pole", northpole4, true, [slot(0, 255, 760, 322), slot(320, 611, 760, 322), slot(0, 1083, 760, 322), slot(320, 1439, 760, 322)], at(378, 956), [a(XMAS, "polar-bear", 8, 200, 150), a(XMAS, "penguin", 922, 1666, 150), a(XMAS, "snowflake", 220, 943, 130), a(XMAS, "sleigh", 730, 943, 130)], MAT),
  v("workshop-2", "Santa's Workshop", workshop2, true, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(XMAS, "gift", 35, 198, 150), a(XMAS, "santa-hat", 895, 1668, 150), a(XMAS, "sleigh", 220, 943, 130), a(XMAS, "reindeer", 730, 943, 130)]),
  v("workshop-3", "Santa's Workshop", workshop3, true, [slot(0, 263, 820, 430), slot(260, 733, 820, 430), slot(0, 1323, 820, 430)], at(378, 1191), [a(XMAS, "gift", 8, 208, 150), a(XMAS, "santa-hat", 725, 1658, 150), a(XMAS, "sleigh", 220, 1178, 130), a(XMAS, "reindeer", 730, 1178, 130)], MAT),
  v("workshop-4", "Santa's Workshop", workshop4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "gift", 270, 200, 150), a(XMAS, "santa-hat", 660, 1666, 150), a(XMAS, "sleigh", 220, 943, 130), a(XMAS, "reindeer", 730, 943, 130)]),
  v("peppermint-2", "Peppermint Twist", peppermint2, true, [slot(90, 323, 780, 585), slot(210, 1108, 780, 585)], at(378, 956), [a(XMAS, "candy-cane", 35, 268, 150), a(XMAS, "ho-ho-ho", 895, 1598, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "stocking", 730, 943, 130)], pad(20, 20, 20, 20)),
  v("peppermint-3", "Peppermint Twist", peppermint3, true, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(XMAS, "candy-cane", 195, 199, 150), a(XMAS, "ho-ho-ho", 735, 1667, 150), a(XMAS, "gift", 220, 1181, 130), a(XMAS, "stocking", 730, 1181, 130)]),
  v("peppermint-4", "Peppermint Twist", peppermint4, true, [slot(82, 255, 620, 322), slot(378, 611, 620, 322), slot(82, 1083, 620, 322), slot(378, 1439, 620, 322)], at(378, 956), [a(XMAS, "candy-cane", 27, 200, 150), a(XMAS, "ho-ho-ho", 903, 1666, 150), a(XMAS, "gift", 220, 943, 130), a(XMAS, "stocking", 730, 943, 130)], OUTLINE),
  v("starry-2", "Starry Eve", starry2, true, [slot(0, 293, 880, 620), slot(200, 1103, 880, 620)], at(378, 956), [a(XMAS, "star", 8, 238, 150), a(XMAS, "reindeer", 922, 1628, 150), a(XMAS, "sleigh", 220, 943, 130), a(XMAS, "snowflake", 730, 943, 130)], OUTLINE),
  v("starry-3", "Starry Eve", starry3, true, [slot(100, 266, 880, 420), slot(100, 730, 880, 420), slot(100, 1330, 880, 420)], at(378, 1188), [a(XMAS, "star", 45, 211, 150), a(XMAS, "reindeer", 885, 1655, 150), a(XMAS, "sleigh", 220, 1175, 130), a(XMAS, "snowflake", 730, 1175, 130)]),
  v("starry-4", "Starry Eve", starry4, true, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(XMAS, "star", 29, 200, 150), a(XMAS, "reindeer", 901, 1666, 150), a(XMAS, "sleigh", 220, 943, 130), a(XMAS, "snowflake", 730, 943, 130)], MAT),
  v("hollyberry-2", "Holly Berry", hollyberry2, true, [slot(180, 295, 720, 540), slot(180, 1115, 720, 540)], at(378, 956), [a(XMAS, "holly", 125, 240, 150), a(XMAS, "wreath", 805, 1560, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "cocoa", 730, 943, 130)]),
  v("hollyberry-3", "Holly Berry", hollyberry3, true, [slot(84, 263, 660, 430), slot(336, 733, 660, 430), slot(84, 1323, 660, 430)], at(378, 1191), [a(XMAS, "holly", 29, 208, 150), a(XMAS, "wreath", 649, 1658, 150), a(XMAS, "bells", 220, 1178, 130), a(XMAS, "cocoa", 730, 1178, 130)], MAT),
  v("hollyberry-4", "Holly Berry", hollyberry4, true, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(XMAS, "holly", 270, 200, 150), a(XMAS, "wreath", 660, 1666, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "cocoa", 730, 943, 130)]),
  v("snowglobe-2", "Snow Globe", snowglobe2, true, [slot(74, 388, 860, 620), slot(406, 1178, 600, 450)], at(378, 1041), [a(XMAS, "snowman", 19, 333, 150), a(XMAS, "snowflake", 911, 1533, 150), a(XMAS, "tree", 220, 1028, 130), a(XMAS, "penguin", 730, 1028, 130)], MAT),
  v("snowglobe-3", "Snow Globe", snowglobe3, true, [slot(300, 265, 480, 360), slot(300, 745, 480, 360), slot(300, 1335, 480, 360)], at(378, 1196), [a(XMAS, "snowman", 245, 210, 150), a(XMAS, "snowflake", 685, 1600, 150), a(XMAS, "tree", 220, 1183, 130), a(XMAS, "penguin", 730, 1183, 130)]),
  v("snowglobe-4", "Snow Globe", snowglobe4, true, [slot(0, 255, 760, 322), slot(320, 611, 760, 322), slot(0, 1083, 760, 322), slot(320, 1439, 760, 322)], at(378, 956), [a(XMAS, "snowman", 8, 200, 150), a(XMAS, "snowflake", 922, 1666, 150), a(XMAS, "tree", 220, 943, 130), a(XMAS, "penguin", 730, 943, 130)], OUTLINE),
  v("noel-2", "Vintage Noel", noel2, true, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(XMAS, "ornament", 85, 253, 150), a(XMAS, "merry-xmas", 845, 1613, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "tree", 730, 943, 130)]),
  v("noel-3", "Vintage Noel", noel3, true, [slot(90, 268, 900, 520), slot(74, 828, 640, 380), slot(366, 1368, 640, 380)], at(378, 1236), [a(XMAS, "ornament", 35, 213, 150), a(XMAS, "merry-xmas", 911, 1653, 150), a(XMAS, "bells", 220, 1223, 130), a(XMAS, "tree", 730, 1223, 130)], MAT),
  v("noel-4", "Vintage Noel", noel4, true, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(XMAS, "ornament", 205, 200, 150), a(XMAS, "merry-xmas", 725, 1666, 150), a(XMAS, "bells", 220, 943, 130), a(XMAS, "tree", 730, 943, 130)]),
  v("paper-2", "Paper White", paper2, false, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(FRAME, "paper-clip", 15, 298, 150), a(FRAME, "line-star", 915, 1568, 150), a(FRAME, "hello-tag", 220, 943, 130), a(FRAME, "daisy", 730, 943, 130)]),
  v("paper-3", "Paper White", paper3, false, [slot(0, 251, 820, 430), slot(260, 725, 820, 430), slot(0, 1335, 820, 430)], at(378, 1193), [a(FRAME, "paper-clip", 8, 196, 150), a(FRAME, "line-star", 725, 1670, 150), a(FRAME, "hello-tag", 220, 1180, 130), a(FRAME, "daisy", 730, 1180, 130)], OUTLINE),
  v("paper-4", "Paper White", paper4, false, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(FRAME, "paper-clip", 155, 200, 150), a(FRAME, "line-star", 775, 1666, 150), a(FRAME, "hello-tag", 220, 943, 130), a(FRAME, "daisy", 730, 943, 130)]),
  v("sage-2", "Sage & Simple", sage2, false, [slot(0, 303, 880, 620), slot(200, 1093, 880, 620)], at(378, 956), [a(FRAME, "leaf-sprig", 8, 248, 150), a(FRAME, "daisy", 922, 1618, 150), a(FRAME, "sage-sun", 220, 943, 130), a(FRAME, "line-star", 730, 943, 130)], MAT),
  v("sage-3", "Sage & Simple", sage3, false, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(FRAME, "leaf-sprig", 195, 199, 150), a(FRAME, "daisy", 735, 1667, 150), a(FRAME, "sage-sun", 220, 1181, 130), a(FRAME, "line-star", 730, 1181, 130)]),
  v("sage-4", "Sage & Simple", sage4, false, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(FRAME, "leaf-sprig", 29, 200, 150), a(FRAME, "daisy", 901, 1666, 150), a(FRAME, "sage-sun", 220, 943, 130), a(FRAME, "line-star", 730, 943, 130)], MAT),
  v("strawberry-2", "Strawberry Milk", strawberry2, false, [slot(180, 295, 720, 540), slot(180, 1115, 720, 540)], at(378, 956), [a(FRAME, "strawberry", 125, 240, 150), a(FRAME, "bow", 805, 1560, 150), a(FRAME, "pink-heart", 220, 943, 130), a(FRAME, "yellow-star", 730, 943, 130)]),
  v("strawberry-3", "Strawberry Milk", strawberry3, false, [slot(114, 310, 440, 330), slot(526, 760, 440, 330), slot(114, 1320, 440, 330)], at(378, 1181), [a(FRAME, "strawberry", 59, 255, 150), a(FRAME, "bow", 459, 1555, 150), a(FRAME, "pink-heart", 220, 1168, 130), a(FRAME, "yellow-star", 730, 1168, 130)], pad(24, 24, 80, 24)),
  v("strawberry-4", "Strawberry Milk", strawberry4, false, [slot(260, 255, 560, 322), slot(260, 611, 560, 322), slot(260, 1083, 560, 322), slot(260, 1439, 560, 322)], at(378, 956), [a(FRAME, "strawberry", 205, 200, 150), a(FRAME, "bow", 725, 1666, 150), a(FRAME, "pink-heart", 220, 943, 130), a(FRAME, "yellow-star", 730, 943, 130)]),
  v("cloud-2", "Cotton Cloud", cloud2, false, [slot(90, 323, 780, 585), slot(210, 1108, 780, 585)], at(378, 956), [a(FRAME, "happy-cloud", 35, 268, 150), a(FRAME, "rainbow", 895, 1598, 150), a(FRAME, "yellow-star", 220, 943, 130), a(FRAME, "pink-heart", 730, 943, 130)], pad(20, 20, 20, 20)),
  v("cloud-3", "Cotton Cloud", cloud3, false, [slot(160, 254, 760, 436), slot(160, 730, 760, 436), slot(160, 1326, 760, 436)], at(378, 1194), [a(FRAME, "happy-cloud", 105, 199, 150), a(FRAME, "rainbow", 825, 1667, 150), a(FRAME, "yellow-star", 220, 1181, 130), a(FRAME, "pink-heart", 730, 1181, 130)]),
  v("cloud-4", "Cotton Cloud", cloud4, false, [slot(0, 255, 760, 322), slot(320, 611, 760, 322), slot(0, 1083, 760, 322), slot(320, 1439, 760, 322)], at(378, 956), [a(FRAME, "happy-cloud", 8, 200, 150), a(FRAME, "rainbow", 922, 1666, 150), a(FRAME, "yellow-star", 220, 943, 130), a(FRAME, "pink-heart", 730, 943, 130)], MAT),
  v("retro-2", "Groovy", retro2, false, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(FRAME, "retro-sun", 15, 298, 150), a(FRAME, "groovy-flower", 915, 1568, 150), a(FRAME, "smile-face", 220, 943, 130), a(FRAME, "photo-camera", 730, 943, 130)]),
  v("retro-3", "Groovy", retro3, false, [slot(100, 266, 880, 420), slot(100, 730, 880, 420), slot(100, 1330, 880, 420)], at(378, 1188), [a(FRAME, "retro-sun", 45, 211, 150), a(FRAME, "groovy-flower", 885, 1655, 150), a(FRAME, "smile-face", 220, 1175, 130), a(FRAME, "photo-camera", 730, 1175, 130)]),
  v("retro-4", "Groovy", retro4, false, [slot(240, 255, 600, 322), slot(240, 611, 600, 322), slot(240, 1083, 600, 322), slot(240, 1439, 600, 322)], at(378, 956), [a(FRAME, "retro-sun", 185, 200, 150), a(FRAME, "groovy-flower", 745, 1666, 150), a(FRAME, "smile-face", 220, 943, 130), a(FRAME, "photo-camera", 730, 943, 130)]),
  v("diary-2", "Photo Diary", diary2, false, [slot(100, 355, 640, 480), slot(340, 1115, 640, 480)], at(378, 956), [a(FRAME, "love-stamp", 45, 300, 150), a(FRAME, "washi-heart", 885, 1500, 150), a(FRAME, "photo-camera", 220, 943, 130), a(FRAME, "daisy", 730, 943, 130)], pad(30, 30, 96, 30)),
  v("diary-3", "Photo Diary", diary3, false, [slot(300, 265, 480, 360), slot(300, 745, 480, 360), slot(300, 1335, 480, 360)], at(378, 1196), [a(FRAME, "love-stamp", 245, 210, 150), a(FRAME, "washi-heart", 685, 1600, 150), a(FRAME, "photo-camera", 220, 1183, 130), a(FRAME, "daisy", 730, 1183, 130)]),
  v("diary-4", "Photo Diary", diary4, false, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(FRAME, "love-stamp", 29, 200, 150), a(FRAME, "washi-heart", 901, 1666, 150), a(FRAME, "photo-camera", 220, 943, 130), a(FRAME, "daisy", 730, 943, 130)], MAT),
  v("deco-2", "Black & Gold", deco2, false, [slot(90, 253, 900, 670), slot(90, 1093, 900, 670)], at(378, 956), [a(FRAME, "diamond", 35, 198, 150), a(FRAME, "champagne", 895, 1668, 150), a(FRAME, "gold-sparkle", 220, 943, 130), a(FRAME, "pearls", 730, 943, 130)]),
  v("deco-3", "Black & Gold", deco3, false, [slot(84, 263, 660, 430), slot(336, 733, 660, 430), slot(84, 1323, 660, 430)], at(378, 1191), [a(FRAME, "diamond", 29, 208, 150), a(FRAME, "champagne", 649, 1658, 150), a(FRAME, "gold-sparkle", 220, 1178, 130), a(FRAME, "pearls", 730, 1178, 130)], MAT),
  v("deco-4", "Black & Gold", deco4, false, [slot(210, 255, 660, 322), slot(210, 611, 660, 322), slot(210, 1083, 660, 322), slot(210, 1439, 660, 322)], at(378, 956), [a(FRAME, "diamond", 155, 200, 150), a(FRAME, "champagne", 775, 1666, 150), a(FRAME, "gold-sparkle", 220, 943, 130), a(FRAME, "pearls", 730, 943, 130)]),
  v("marble-2", "Rosé", marble2, false, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(FRAME, "rose", 85, 253, 150), a(FRAME, "rose-heart", 845, 1613, 150), a(FRAME, "pearls", 220, 943, 130), a(FRAME, "bow", 730, 943, 130)]),
  v("marble-3", "Rosé", marble3, false, [slot(90, 268, 900, 520), slot(74, 828, 640, 380), slot(366, 1368, 640, 380)], at(378, 1236), [a(FRAME, "rose", 35, 213, 150), a(FRAME, "rose-heart", 911, 1653, 150), a(FRAME, "pearls", 220, 1223, 130), a(FRAME, "bow", 730, 1223, 130)], MAT),
  v("marble-4", "Rosé", marble4, false, [slot(325, 255, 430, 322), slot(325, 611, 430, 322), slot(325, 1083, 430, 322), slot(325, 1439, 430, 322)], at(378, 956), [a(FRAME, "rose", 270, 200, 150), a(FRAME, "rose-heart", 660, 1666, 150), a(FRAME, "pearls", 220, 943, 130), a(FRAME, "bow", 730, 943, 130)]),
  v("pop-2", "Pop Party", pop2, false, [slot(0, 303, 880, 620), slot(200, 1093, 880, 620)], at(378, 956), [a(FRAME, "wow-bubble", 8, 248, 150), a(FRAME, "lightning", 922, 1618, 150), a(FRAME, "pop-heart", 220, 943, 130), a(FRAME, "yellow-star", 730, 943, 130)], MAT),
  v("pop-3", "Pop Party", pop3, false, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(FRAME, "wow-bubble", 195, 199, 150), a(FRAME, "lightning", 735, 1667, 150), a(FRAME, "pop-heart", 220, 1181, 130), a(FRAME, "yellow-star", 730, 1181, 130)]),
  v("pop-4", "Pop Party", pop4, false, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(FRAME, "wow-bubble", 29, 200, 150), a(FRAME, "lightning", 901, 1666, 150), a(FRAME, "pop-heart", 220, 943, 130), a(FRAME, "yellow-star", 730, 943, 130)], MAT),
  v("arcade-2", "Player Two", arcade2, false, [slot(70, 353, 940, 560), slot(70, 1103, 940, 560)], at(378, 956), [a(FRAME, "controller", 15, 298, 150), a(FRAME, "pixel-heart", 915, 1568, 150), a(FRAME, "pixel-star", 220, 943, 130), a(FRAME, "lightning", 730, 943, 130)]),
  v("arcade-3", "Player Two", arcade3, false, [slot(0, 251, 820, 430), slot(260, 725, 820, 430), slot(0, 1335, 820, 430)], at(378, 1193), [a(FRAME, "controller", 8, 196, 150), a(FRAME, "pixel-heart", 725, 1670, 150), a(FRAME, "pixel-star", 220, 1180, 130), a(FRAME, "lightning", 730, 1180, 130)], OUTLINE),
  v("arcade-4", "Player Two", arcade4, false, [slot(240, 255, 600, 322), slot(240, 611, 600, 322), slot(240, 1083, 600, 322), slot(240, 1439, 600, 322)], at(378, 956), [a(FRAME, "controller", 185, 200, 150), a(FRAME, "pixel-heart", 745, 1666, 150), a(FRAME, "pixel-star", 220, 943, 130), a(FRAME, "lightning", 730, 943, 130)]),
  v("birthday-2", "Happy Birthday", birthday2, false, [slot(140, 308, 800, 600), slot(140, 1108, 800, 600)], at(378, 956), [a(FRAME, "cake", 85, 253, 150), a(FRAME, "balloon", 845, 1613, 150), a(FRAME, "party-hat", 220, 943, 130), a(FRAME, "pop-heart", 730, 943, 130)]),
  v("birthday-3", "Happy Birthday", birthday3, false, [slot(0, 263, 820, 430), slot(260, 733, 820, 430), slot(0, 1323, 820, 430)], at(378, 1191), [a(FRAME, "cake", 8, 208, 150), a(FRAME, "balloon", 725, 1658, 150), a(FRAME, "party-hat", 220, 1178, 130), a(FRAME, "pop-heart", 730, 1178, 130)], MAT),
  v("birthday-4", "Happy Birthday", birthday4, false, [slot(84, 255, 620, 322), slot(376, 611, 620, 322), slot(84, 1083, 620, 322), slot(376, 1439, 620, 322)], at(378, 956), [a(FRAME, "cake", 29, 200, 150), a(FRAME, "balloon", 901, 1666, 150), a(FRAME, "party-hat", 220, 943, 130), a(FRAME, "pop-heart", 730, 943, 130)], MAT),
  v("newyear-2", "Hello 2027", newyear2, false, [slot(74, 388, 860, 620), slot(406, 1178, 600, 450)], at(378, 1041), [a(FRAME, "champagne", 19, 333, 150), a(FRAME, "clock-12", 911, 1533, 150), a(FRAME, "year-2027", 220, 1028, 130), a(FRAME, "firework", 730, 1028, 130)], MAT),
  v("newyear-3", "Hello 2027", newyear3, false, [slot(250, 254, 580, 436), slot(250, 730, 580, 436), slot(250, 1326, 580, 436)], at(378, 1194), [a(FRAME, "champagne", 195, 199, 150), a(FRAME, "clock-12", 735, 1667, 150), a(FRAME, "year-2027", 220, 1181, 130), a(FRAME, "firework", 730, 1181, 130)]),
  v("newyear-4", "Hello 2027", newyear4, false, [slot(0, 255, 760, 322), slot(320, 611, 760, 322), slot(0, 1083, 760, 322), slot(320, 1439, 760, 322)], at(378, 956), [a(FRAME, "champagne", 8, 200, 150), a(FRAME, "clock-12", 922, 1666, 150), a(FRAME, "year-2027", 220, 943, 130), a(FRAME, "firework", 730, 943, 130)], OUTLINE),
];
