// Strip templates: background image, photo slots (in template pixels) and optional stickers.
import { hdTemplates } from "./hdTemplates";
import { canvaTemplates } from "./canvaTemplates";
// Import template images
import colorfullStrip from "../assets/strip/colorfull.png";
import cuteStrip from "../assets/strip/cute.png";
import halloweenStrip from "../assets/strip/halloween.png";
import spaceStrip from "../assets/strip/space.png";
import night from "../assets/strip/night.png";
import racingSport from "../assets/strip/racing_sport.png";
import onepiece from "../assets/strip/one-piece.png";
import gamePixel from "../assets/strip/game_pixel.png";
import coboy from "../assets/strip/coboy.png";
import rrq from "../assets/strip/rrq.png";
import christmas4 from "../assets/strip/christmas_4.png";
import christmas3 from "../assets/strip/christmas_3.png";
import christmas2 from "../assets/strip/christmas_2.png";

// Import template assets
import halloweenCat from "../assets/strip/halloween_assets/cat.png";
import halloweenSign from "../assets/strip/halloween_assets/sign.png";
import halloweenCatWall from "../assets/strip/halloween_assets/cat_wall.png";

import cuteCatMellow from "../assets/strip/cute/cat_mellow.png";
import cuteKiyowo from "../assets/strip/cute/kiyowoo.png";

import colorfulChatLeft from "../assets/strip/colorful/chat_left.png";
import colorfulChatRight from "../assets/strip/colorful/chat_right.png";

import spaceAstronot from "../assets/strip/space/astronot_dab.png";
import spaceMeteor from "../assets/strip/space/meteor_duar.png";

import pirateLuffy from "../assets/strip/pirate/d-luffy.png";
import pirateDevilFruit from "../assets/strip/pirate/devil_fruit.png";
import pirateLuffyHat from "../assets/strip/pirate/luffy_hat.png";

import gamePixelSign from "../assets/strip/game_pixel/sign_pixel.png";
import gamePixelStar from "../assets/strip/game_pixel/star.png";

import coboyMoneyBar from "../assets/strip/coboy/money_bar.png";
import coboyHorse from "../assets/strip/coboy/horse.png";
import coboySaloonSign from "../assets/strip/coboy/saloon_sign.png";
import coboyGate from "../assets/strip/coboy/gate.png";

import raceLogo from "../assets/strip/racing_sport/logo_f1.png";
import raceWheel from "../assets/strip/racing_sport/wheel.png";

import rrqBomb from "../assets/strip/rrq/bomb.png";
import rrqBoxHead from "../assets/strip/rrq/box_head.png";
import rrqOvalHead from "../assets/strip/rrq/oval_head.png";
import rrqHastag from "../assets/strip/rrq/hastag_runner.png";

import ice from "../assets/strip/christmas_4/ice.png";
import snow_leaf from "../assets/strip/christmas_4/snow_leaf.png";
import snow_right from "../assets/strip/christmas_4/snow_right.png";
import snow_sleep from "../assets/strip/christmas_4/snow_sleep.png";

import santa_with_pet from "../assets/strip/christmas_3/santa_with_pet.png";
import santa from "../assets/strip/christmas_3/santa.png";
import deer from "../assets/strip/christmas_3/deer.png";

// Template data with precise photo positions
const classicTemplates = [
  {
    id: "rrq",
    name: "RRQ",
    image: rrq,
    photoCount: 2,
    dimensions: { width: 800, height: 374 },
    photoPositions: [
      { x: 30, y: 58, width: 362, height: 246 },
      { x: 411, y: 58, width: 362, height: 246 },
    ],
    assets: [
      {
        id: "runner_up",
        image: rrqHastag,
        x: 13,
        y: 38,
        width: 65,
        height: 65,
        preview: rrqHastag,
      },
      {
        id: "bomb",
        image: rrqBomb,
        x: 720,
        y: 40,
        width: 75,
        height: 75,
        preview: rrqBomb,
      },
      {
        id: "box_head",
        image: rrqBoxHead,
        x: 10,
        y: 288,
        width: 65,
        height: 65,
        preview: rrqBoxHead,
      },
      {
        id: "oval_head",
        image: rrqOvalHead,
        x: 750,
        y: 275,
        width: 70,
        height: 70,
        preview: rrqOvalHead,
      },
    ],
  },
  {
    id: "christmas2",
    name: "Christmas",
    image: christmas2,
    photoCount: 2,
    dimensions: { width: 800, height: 374 },
    photoPositions: [
      { x: 130, y: 90, width: 249, height: 170 },
      { x: 409, y: 90, width: 249, height: 170 },
    ],
    assets: [
      { id: "deer", image: deer, x: 150, y: 258, width: 110, height: 55, preview: deer },
      { id: "santa", image: santa, x: 369, y: 52, width: 50, height: 50, preview: santa },
      { id: "ice", image: ice, x: 112, y: 70, width: 45, height: 45, preview: ice },
      { id: "ice_2", image: ice, x: 632, y: 70, width: 45, height: 45, preview: ice },
      { id: "snow_sleep", image: snow_sleep, x: 590, y: 222, width: 110, height: 55, preview: snow_sleep },
    ],
  },
  {
    id: "night",
    name: "Night",
    image: night,
    photoCount: 2,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 70, width: 253, height: 177 },
      { x: 20, y: 260, width: 253, height: 177 },
    ],
  },
  {
    id: "game-pixel",
    name: "Pixel Game",
    image: gamePixel,
    photoCount: 2,
    dimensions: { width: 800, height: 374 },
    photoPositions: [
      { x: 26, y: 57, width: 370, height: 259 },
      { x: 407, y: 57, width: 370, height: 259 },
    ],
    assets: [
      {
        id: "star_left_top",
        image: gamePixelStar,
        x: 17,
        y: 40,
        width: 50,
        height: 50,
        preview: gamePixelStar,
      },
      {
        id: "star_right_top",
        image: gamePixelStar,
        x: 740,
        y: 40,
        width: 50,
        height: 50,
        preview: gamePixelStar,
      },
      {
        id: "star_left_bottom",
        image: gamePixelStar,
        x: 17,
        y: 280,
        width: 50,
        height: 50,
        preview: gamePixelStar,
      },
      {
        id: "star_right_bottom",
        image: gamePixelStar,
        x: 740,
        y: 280,
        width: 50,
        height: 50,
        preview: gamePixelStar,
      },
      {
        id: "sign_pixel",
        image: gamePixelSign,
        x: 365,
        y: 55,
        width: 70,
        height: 70,
        preview: gamePixelSign,
      },
    ],
  },
  {
    id: "coboy",
    name: "Cowboy",
    image: coboy,
    photoCount: 2,
    dimensions: { width: 800, height: 374 },
    photoPositions: [
      { x: 21, y: 19, width: 370, height: 259 },
      { x: 410, y: 103, width: 370, height: 259 },
    ],
    assets: [
      {
        id: "money_bar",
        image: coboyMoneyBar,
        x: -10,
        y: 232,
        width: 85,
        height: 85,
        preview: coboyMoneyBar,
      },
      {
        id: "horse",
        image: coboyHorse,
        x: 321,
        y: 212,
        width: 90,
        height: 90,
        preview: coboyHorse,
      },
      {
        id: "saloon_sign",
        image: coboySaloonSign,
        x: 515,
        y: 20,
        width: 160,
        height: 98,
        preview: coboySaloonSign,
      },
      {
        id: "gate_bar",
        image: coboyGate,
        x: 550,
        y: 290,
        width: 90,
        height: 90,
        preview: coboyGate,
      },
    ],
  },
  // 3 PHOTOS
  {
    id: "colorfull",
    name: "Colorful",
    image: colorfullStrip,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 130, width: 253, height: 177 },
      { x: 20, y: 332, width: 253, height: 177 },
      { x: 20, y: 544, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "chat_right",
        image: colorfulChatRight,
        x: 203,
        y: 270,
        width: 80,
        height: 80,
        preview: colorfulChatRight,
      },
      {
        id: "chat_left",
        image: colorfulChatLeft,
        x: 28,
        y: 480,
        width: 80,
        height: 80,
        preview: colorfulChatLeft,
      },
    ],
  },
  {
    id: "christmas3",
    name: "Christmas",
    image: christmas3,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 90, width: 253, height: 177 },
      { x: 20, y: 297, width: 253, height: 177 },
      { x: 20, y: 504, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "santa",
        image: santa,
        x: 10,
        y: 230,
        width: 50,
        height: 50,
        preview: santa,
      },
      {
        id: "santa_with_pet",
        image: santa_with_pet,
        x: 91,
        y: 470,
        width: 110,
        height: 44,
        preview: santa_with_pet,
      },
    ],
  },
  {
    id: "cute",
    name: "Cute",
    image: cuteStrip,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 75, width: 253, height: 177 },
      { x: 20, y: 297, width: 253, height: 177 },
      { x: 20, y: 519, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "cat_mellow",
        image: cuteCatMellow,
        x: 0,
        y: 220,
        width: 100,
        height: 100,
        preview: cuteCatMellow,
      },
      {
        id: "kiyowoo",
        image: cuteKiyowo,
        x: 210,
        y: 440,
        width: 80,
        height: 80,
        preview: cuteKiyowo,
      },
    ],
  },
  {
    id: "halloween",
    name: "Halloween",
    image: halloweenStrip,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 75, width: 253, height: 177 },
      { x: 20, y: 297, width: 253, height: 177 },
      { x: 20, y: 519, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "cat",
        image: halloweenCat,
        x: 160,
        y: 468,
        width: 110,
        height: 60,
        preview: halloweenCat,
      },
      {
        id: "sign",
        image: halloweenSign,
        x: 86,
        y: 30,
        width: 125,
        height: 70,
        preview: halloweenSign,
      },
      {
        id: "catWall",
        image: halloweenCatWall,
        x: 0 - 26,
        y: 197,
        width: 150,
        height: 150,
        preview: halloweenCatWall,
      },
    ],
    textOptions: [
      {
        id: "halloween-text",
        x: 60,
        y: 700,
        defaultText: "Happy Halloween!",
        color: "white",
        fontSize: 20,
      },
    ],
  },
  {
    id: "space",
    name: "Space",
    image: spaceStrip,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 0, y: 90, width: 253, height: 177 },
      { x: 297 - 253, y: 307, width: 253, height: 177 },
      { x: 0, y: 524, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "astronot_dab",
        image: spaceAstronot,
        x: 0,
        y: 440,
        width: 105,
        height: 105,
        preview: spaceAstronot,
      },
      {
        id: "meteor",
        image: spaceMeteor,
        x: 175,
        y: 225,
        width: 100,
        height: 100,
        preview: spaceMeteor,
      },
    ],
  },
  {
    id: "one-piece",
    name: "Pirate",
    image: onepiece,
    photoCount: 3,
    dimensions: { width: 292, height: 876 },
    photoPositions: [
      { x: 20, y: 20, width: 253, height: 177 },
      { x: 20, y: 227, width: 242, height: 177 },
      { x: 20, y: 434, width: 253, height: 177 },
    ],
    assets: [
      {
        id: "luffy",
        image: pirateLuffy,
        x: 51,
        y: 200,
        width: 187,
        height: 33,
        preview: pirateLuffy,
      },
      {
        id: "devil-fruit",
        image: pirateDevilFruit,
        x: 213,
        y: 5,
        width: 75,
        height: 75,
        preview: pirateDevilFruit,
      },
      {
        id: "luffy-hat",
        image: pirateLuffyHat,
        x: 0,
        y: 8,
        width: 90,
        height: 90,
        preview: pirateLuffyHat,
      },
    ],
  },

  //4 Photos
  {
    id: "christmas_4",
    name: "Christmas Edition",
    image: christmas4,
    photoCount: 4,
    dimensions: { width: 292, height: 940 },
    photoPositions: [
      { x: 20, y: 20, width: 252, height: 177 },
      { x: 20, y: 207, width: 252, height: 177 },
      { x: 20, y: 394, width: 252, height: 177 },
      { x: 20, y: 581, width: 252, height: 177 },
    ],
    assets: [
      {
        id: "ice",
        image: ice,
        x: 10,
        y: 10,
        width: 50,
        height: 50,
        preview: ice,
      },
      {
        id: "ice_2",
        image: ice,
        x: 235,
        y: 200,
        width: 50,
        height: 50,
        preview: ice,
      },
      {
        id: "snow_leaf",
        image: snow_leaf,
        x: -20,
        y: 310,
        width: 120,
        height: 120,
        preview: snow_leaf,
      },
      {
        id: "snow_right",
        image: snow_right,
        x: 190,
        y: 505,
        width: 130,
        height: 130,
        preview: snow_right,
      },
      {
        id: "snow_sleep",
        image: snow_sleep,
        x: -25,
        y: 690,
        width: 150,
        height: 75,
        preview: snow_sleep,
      },
    ],
  },

  {
    id: "racing_sport",
    name: "Racing Sport",
    image: racingSport,
    photoCount: 4,
    dimensions: { width: 876, height: 565.49 },
    photoPositions: [
      { x: 85, y: 58, width: 336, height: 206 },
      { x: 87, y: 288, width: 336, height: 206 },
      { x: 453, y: 92, width: 336, height: 206 },
      { x: 454, y: 323, width: 336, height: 206 },
    ],
    assets: [
      {
        id: "logo_f1",
        image: raceLogo,
        x: 350,
        y: 280,
        width: 170,
        height: 80,
        preview: raceLogo,
      },
      {
        id: "wheel",
        image: raceWheel,
        x: 55,
        y: 455,
        width: 90,
        height: 90,
        preview: raceWheel,
      },
    ],
  },
];

// Canva frames first, then the code-drawn HD frames, then the classic PNG frames.
// Classic artwork has no visible photo slots, so the picker marks them (`slotHint`).
export const templates = [
  ...canvaTemplates,
  ...hdTemplates,
  ...classicTemplates.map((template) => ({ ...template, slotHint: true })),
];

// Christmas edition frames get a red card in the frame picker
export const isChristmas = (template) =>
  Boolean(template.christmas) || template.id.startsWith("christmas");

export const isVertical = (template) =>
  template.dimensions.height > template.dimensions.width;
