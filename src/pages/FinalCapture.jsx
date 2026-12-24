import { useState, useRef, useEffect, useMemo } from "react";
import {
  Stage,
  Layer,
  Image as KonvaImage,
  Rect,
  Text,
  Group,
  Transformer,
} from "react-konva";
import {
  Download,
  ChevronLeft,
  Upload,
  Smile,
  Type,
  Image as ImageIcon,
  RotateCcw,
  RotateCw,
  Share2,
  Instagram,
  MessageSquare,
  X,
  CalendarClock,
  Plus,
  Trash2,
  Hand,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { templates, isVertical, isChristmas } from "../data/templates";
import { loadFilteredImage } from "../utils/filters";
import {
  STORY_THEMES,
  buildStoryImage,
  isMobile,
  openInstagramApp,
  preloadStoryThemes,
  storyThemeFor,
} from "../utils/storyImage";
import {
  STICKERS as STICKER_LIBRARY,
  LOGO_STICKER_ID,
  loadLogoStickerSrc,
} from "../art/stickers";
import {
  Button,
  Credit,
  Label,
  Logo,
  Segmented,
  Snow,
  TopBar,
} from "../components/ui";
import { buttonClass } from "../components/buttonClass";
import { PHOTO_STYLES, photoStyleSpec, archPath, contrastInk } from "../utils/photoStyles";

const LOGO_URL = "/camcy.svg";

// Custom strip geometry (in strip pixels)
const STRIP_SHORT_SIDE = 400;
const PHOTO_GAP = 20;
const FOOTER_HEIGHT = 56;
const PHOTO_ASPECT = 4 / 3;
const MAX_HISTORY = 50;
const HD_WIDTH = 1600; // frames at least this wide export at 1×, smaller ones at 2×

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

// SVG frames are rasterized once so Konva doesn't re-render the vector on every draw
const rasterize = (img, width, height) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(img, 0, 0, width, height);
  return canvas;
};

// Colour of one pixel of an image or canvas, as "#rrggbb"
const sampleColor = (img, x, y) => {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, Math.round(x), Math.round(y), 1, 1, 0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
  } catch {
    return "#ffffff";
  }
};

const NO_PAD = { top: 0, right: 0, bottom: 0, left: 0 };

// Photo numbers drawn over a frame thumbnail (same "contain" fit as the image
// underneath). Frames whose artwork has no visible slots also get dashed boxes.
const SlotHint = ({ template }) => {
  const { width, height } = template.dimensions;
  const boxes = Boolean(template.slotHint);
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {template.photoPositions.map((slot, i) => {
        const cx = slot.x + slot.width / 2;
        const cy = slot.y + slot.height / 2;
        const size = Math.min(slot.width, slot.height) * (boxes ? 0.32 : 0.22);
        return (
          <g key={i}>
            {boxes ? (
              <rect
                x={slot.x}
                y={slot.y}
                width={slot.width}
                height={slot.height}
                fill="rgba(21, 17, 14, 0.55)"
                stroke="#f2e8d5"
                strokeWidth={1.25}
                strokeDasharray="4 3"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <circle cx={cx} cy={cy} r={size * 0.9} fill="rgba(21, 17, 14, 0.72)" />
            )}
            <text
              x={cx}
              y={cy}
              fill="#f2e8d5"
              fontSize={size}
              fontWeight="600"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// The frame's photo mat colour (sampled once per frame). Frames with only a
// line around the photo get a paper card instead, as their backgrounds are
// often patterned and a flat patch would show.
const PAPER = "#fffdf8";
const matColors = new Map();
const matColorOf = (template, image) => {
  if (!matColors.has(template.id)) {
    const slot = template.photoPositions[0];
    const pad = template.slotPad ?? NO_PAD;
    matColors.set(
      template.id,
      // Sample the top mat: side mats can be cut off where photos bleed to the edge
      pad.top >= 14
        ? sampleColor(image, slot.x + slot.width / 2, slot.y - pad.top / 2)
        : PAPER
    );
  }
  return matColors.get(template.id);
};

const DEFAULT_DATE_TIME = {
  show: true,
  position: { x: 10, y: 10 },
  dateFontSize: 12,
  timeFontSize: 16,
  backgroundColor: "#15110e",
  backgroundOpacity: 0.85,
  textColor: "#f2e8d5",
  cornerRadius: 6,
  padding: 10,
  width: 180,
};

// Crop rect that makes an image fill a box without stretching (CSS object-fit: cover)
const coverCrop = (img, boxWidth, boxHeight) => {
  const imgWidth = img.naturalWidth || img.width;
  const imgHeight = img.naturalHeight || img.height;
  const boxRatio = boxWidth / boxHeight;
  if (imgWidth / imgHeight > boxRatio) {
    const width = imgHeight * boxRatio;
    return { x: (imgWidth - width) / 2, y: 0, width, height: imgHeight };
  }
  const height = imgWidth / boxRatio;
  return { x: 0, y: (imgHeight - height) / 2, width: imgWidth, height };
};

// Photo slots for the custom strip. The strip grows with the photo count so
// photos are never squashed or overlapping.
const getCustomLayout = (layout, count, frameWidth) => {
  const inset = frameWidth + PHOTO_GAP;

  if (layout === "horizontal") {
    const slotHeight = STRIP_SHORT_SIDE - inset * 2 - FOOTER_HEIGHT;
    const slotWidth = slotHeight * PHOTO_ASPECT;
    return {
      width: inset * 2 + count * slotWidth + (count - 1) * PHOTO_GAP,
      height: STRIP_SHORT_SIDE,
      slots: Array.from({ length: count }, (_, i) => ({
        x: inset + i * (slotWidth + PHOTO_GAP),
        y: inset,
        width: slotWidth,
        height: slotHeight,
      })),
    };
  }

  const slotWidth = STRIP_SHORT_SIDE - inset * 2;
  const slotHeight = slotWidth / PHOTO_ASPECT;
  return {
    width: STRIP_SHORT_SIDE,
    height:
      inset * 2 + count * slotHeight + (count - 1) * PHOTO_GAP + FOOTER_HEIGHT,
    slots: Array.from({ length: count }, (_, i) => ({
      x: inset,
      y: inset + i * (slotHeight + PHOTO_GAP),
      width: slotWidth,
      height: slotHeight,
    })),
  };
};

// Width of bold canvas text (Konva's default font), to centre logo + caption together
let measureCtx = null;
const measureText = (text, fontSize) => {
  measureCtx ??= document.createElement("canvas").getContext("2d");
  measureCtx.font = `bold ${fontSize}px Arial`;
  return measureCtx.measureText(text).width;
};

const formatAssetName = (id) =>
  id.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const shallowEqual = (a, b) =>
  !!a && !!b && Object.keys(a).every((key) => Object.is(a[key], b[key]));

/* ---------- Small UI pieces ---------- */

const INPUT_CLASS =
  "w-full rounded-lg border border-cream/10 bg-ink-3 px-3 py-2 text-sm text-cream outline-none focus:border-cream/40";

// Small two-photo sketch of each photo style for the picker
function PhotoStyleIcon({ style }) {
  const photo = "fill-cream/45";
  const card = "fill-cream";
  const tape = "fill-booth/80";
  const stitch = "stroke-cream/70";
  const shapes = {
    original: (
      <>
        <rect x="9" y="4" width="22" height="14" className={photo} />
        <rect x="9" y="22" width="22" height="14" className={photo} />
      </>
    ),
    polaroid: (
      <>
        <g transform="rotate(-6 20 11)">
          <rect x="8" y="2" width="24" height="19" rx="1" className={card} />
          <rect x="10" y="4" width="20" height="12" className={photo} />
        </g>
        <g transform="rotate(5 20 30)">
          <rect x="8" y="21" width="24" height="19" rx="1" className={card} />
          <rect x="10" y="23" width="20" height="12" className={photo} />
        </g>
      </>
    ),
    scrapbook: (
      <>
        <g transform="rotate(-3 20 11)">
          <rect x="9" y="4" width="22" height="14" className={photo} />
          <rect x="6" y="2" width="8" height="3" transform="rotate(-38 10 4)" className={tape} />
          <rect x="26" y="2" width="8" height="3" transform="rotate(38 30 4)" className={tape} />
        </g>
        <g transform="rotate(3 20 29)">
          <rect x="9" y="22" width="22" height="14" className={photo} />
          <rect x="6" y="20" width="8" height="3" transform="rotate(-38 10 22)" className={tape} />
          <rect x="26" y="20" width="8" height="3" transform="rotate(38 30 22)" className={tape} />
        </g>
      </>
    ),
    arch: (
      <>
        <path d="M9 18 V11 A7 7 0 0 1 16 4 H24 A7 7 0 0 1 31 11 V18 Z" className={photo} />
        <path d="M9 36 V29 A7 7 0 0 1 16 22 H24 A7 7 0 0 1 31 29 V36 Z" className={photo} />
      </>
    ),
    stitched: (
      <>
        <rect x="10" y="5" width="20" height="12" rx="3" className={photo} />
        <rect x="8" y="3" width="24" height="16" rx="4" fill="none" className={stitch} strokeDasharray="2 1.5" />
        <rect x="10" y="23" width="20" height="12" rx="3" className={photo} />
        <rect x="8" y="21" width="24" height="16" rx="4" fill="none" className={stitch} strokeDasharray="2 1.5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
      {shapes[style]}
    </svg>
  );
}

function Panel({ icon: Icon, title, action, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-cream/10 bg-ink-2 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2">
          {Icon && <Icon size={14} className="text-cream/50" />}
          <Label>{title}</Label>
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function RangeField({ label, value, min, max, step = 1, suffix = "px", onChange }) {
  return (
    <label className="block space-y-1">
      <span className="flex justify-between text-sm text-cream/80">
        <span>{label}</span>
        <span className="font-mono text-xs text-cream/50">
          {value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-booth"
      />
    </label>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-cream/80">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-7 w-7 cursor-pointer rounded border border-cream/15 bg-transparent"
      />
      {label}
    </label>
  );
}

function TextStyleRow({ color, fontSize, min = 10, max = 40, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="color"
        value={color}
        onChange={(e) => onChange({ color: e.target.value })}
        className="h-7 w-7 cursor-pointer rounded border border-cream/15 bg-transparent"
        aria-label="Text color"
      />
      <input
        type="range"
        min={min}
        max={max}
        value={fontSize}
        onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
        className="flex-1 cursor-pointer accent-booth"
        aria-label="Text size"
      />
      <span className="w-10 text-right font-mono text-xs text-cream/50">
        {fontSize}px
      </span>
    </div>
  );
}

function DateTimeControls({ config, onChange }) {
  const set = (patch) => onChange({ ...config, ...patch });
  return (
    <Panel
      icon={CalendarClock}
      title="Date & time"
      action={
        <Button variant="ghost" size="sm" onClick={() => set({ show: !config.show })}>
          {config.show ? "Hide" : "Show"}
        </Button>
      }
    >
      {config.show && (
        <div className="space-y-3">
          <div className="flex gap-5">
            <ColorField
              label="Background"
              value={config.backgroundColor}
              onChange={(backgroundColor) => set({ backgroundColor })}
            />
            <ColorField
              label="Text"
              value={config.textColor}
              onChange={(textColor) => set({ textColor })}
            />
          </div>
          <RangeField
            label="Background opacity"
            value={Math.round(config.backgroundOpacity * 100)}
            min={0}
            max={100}
            suffix="%"
            onChange={(v) => set({ backgroundOpacity: v / 100 })}
          />
          <RangeField
            label="Date size"
            value={config.dateFontSize}
            min={8}
            max={24}
            onChange={(dateFontSize) => set({ dateFontSize })}
          />
          <RangeField
            label="Time size"
            value={config.timeFontSize}
            min={8}
            max={32}
            onChange={(timeFontSize) => set({ timeFontSize })}
          />
          <RangeField
            label="Width"
            value={config.width}
            min={120}
            max={300}
            onChange={(width) => set({ width })}
          />
          <p className="text-xs text-cream/45">Drag it on the strip to move it.</p>
        </div>
      )}
    </Panel>
  );
}

function ExtraTextControls({ texts, maxFontSize, onAdd, onUpdate, onRemove }) {
  return (
    <Panel
      icon={Type}
      title="Extra text"
      action={
        <Button variant="ghost" size="sm" onClick={onAdd}>
          <Plus size={12} /> Add
        </Button>
      }
    >
      {texts.map((text) => (
        <div key={text.id} className="space-y-2 rounded-lg bg-ink-3/60 p-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={text.text}
              onChange={(e) => onUpdate(text.id, { text: e.target.value })}
              className={INPUT_CLASS}
            />
            <button
              onClick={() => onRemove(text.id)}
              className="p-1 text-cream/50 hover:text-booth"
              aria-label="Remove text"
            >
              <X size={16} />
            </button>
          </div>
          <TextStyleRow
            color={text.color}
            fontSize={text.fontSize}
            max={maxFontSize}
            onChange={(patch) => onUpdate(text.id, patch)}
          />
        </div>
      ))}
      {texts.length > 0 && (
        <p className="text-xs text-cream/45">Drag text on the strip to move it.</p>
      )}
    </Panel>
  );
}

/* ---------- Page ---------- */

// A little looping "drag this photo over there" gesture next to the strip
function DragHint({ done }) {
  return (
    <div className="flex w-full max-w-xs shrink-0 items-center gap-3 rounded-xl border border-cream/10 bg-ink/60 p-3 lg:w-36 lg:flex-col lg:p-4 lg:text-center">
      <div className="relative h-16 w-12 shrink-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-7 rounded border border-dashed border-cream/30" />
        <div className="absolute inset-x-0 bottom-0 h-7 rounded border border-dashed border-cream/30" />
        <motion.div
          className="absolute inset-x-0 top-0 h-7"
          animate={{ y: [0, 0, 36, 36, 0] }}
          transition={{ duration: 2.4, times: [0, 0.15, 0.55, 0.8, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full w-full rounded bg-booth/80 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)]" />
          <Hand size={18} className="absolute -bottom-3 -right-3 fill-cream text-ink" />
        </motion.div>
      </div>
      <p className="text-xs leading-snug text-cream/70">
        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cream">
          {done ? "Swapped!" : "Drag to swap"}
        </span>
        Drag a photo onto another one to switch their places.
      </p>
    </div>
  );
}

export default function FinalCapture() {
  const location = useLocation();
  const navigate = useNavigate();
  const sourceImages = location.state?.images;
  const photoCount = sourceImages?.length ?? 0;

  const stageRef = useRef(null);
  const previewRef = useRef(null);
  const transformerRef = useRef(null);
  const [capturedAt] = useState(() => new Date());
  const [stickerImages, setStickerImages] = useState({}); // sticker id -> image
  const [logoSrc, setLogoSrc] = useState(null); // die-cut logo sticker
  const [logoImage, setLogoImage] = useState(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [selectedStickerId, setSelectedStickerId] = useState(null);

  const [photos, setPhotos] = useState(null); // null = still loading
  const [mode, setMode] = useState("custom");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [orientation, setOrientation] = useState(null);
  const [loadedTemplate, setLoadedTemplate] = useState(null);

  // Editable state (tracked by undo/redo)
  const [frameColor, setFrameColor] = useState("#ffffff");
  const [frameWidth, setFrameWidth] = useState(20);
  const [layout, setLayout] = useState("vertical");
  const [customText, setCustomText] = useState("camcy booth");
  const [customTextPos, setCustomTextPos] = useState(null);
  const [textColor, setTextColor] = useState("#333333");
  const [textFontSize, setTextFontSize] = useState(14);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [stickers, setStickers] = useState([]);
  const [customTexts, setCustomTexts] = useState([]);
  const [templateTexts, setTemplateTexts] = useState([]);
  const [activeAssetIds, setActiveAssetIds] = useState([]);
  const [dateTimeConfig, setDateTimeConfig] = useState(DEFAULT_DATE_TIME);
  const [showLogo, setShowLogo] = useState(true);
  const [photoStyle, setPhotoStyle] = useState("original");
  // photoOrder[slot] = which photo sits in that slot (drag a photo to swap)
  const [photoOrder, setPhotoOrder] = useState(() =>
    Array.from({ length: photoCount }, (_, i) => i)
  );
  const [dropSlot, setDropSlot] = useState(null);
  const [hasSwapped, setHasSwapped] = useState(false);

  const [showShareOptions, setShowShareOptions] = useState(false);
  const [notice, setNotice] = useState(null); // { text, link? }
  const [storyTheme, setStoryTheme] = useState(null); // null = match the frame
  const [sharing, setSharing] = useState(false);
  const [previewBox, setPreviewBox] = useState({ width: 0, height: 0 });

  /* ----- Load captured photos (with their filter baked in) ----- */
  useEffect(() => {
    if (!sourceImages?.length) return;
    let cancelled = false;
    Promise.all(
      sourceImages.map((img) => loadFilteredImage(img.src, img.filter))
    ).then((list) => {
      if (!cancelled) setPhotos(list.filter(Boolean));
    });
    return () => {
      cancelled = true;
    };
  }, [sourceImages]);

  /* ----- Sticker artwork, the logo and fonts ----- */
  useEffect(() => {
    let cancelled = false;
    const library = STICKER_LIBRARY.map((s) => [s.id, s.src]);
    loadLogoStickerSrc()
      .then((src) => {
        if (cancelled) return;
        setLogoSrc(src);
        return loadImage(src).then(
          (img) =>
            !cancelled &&
            img &&
            setStickerImages((map) => ({ ...map, [LOGO_STICKER_ID]: img }))
        );
      })
      .catch((err) => console.error("Logo sticker failed:", err));
    Promise.all(library.map(([, src]) => loadImage(src))).then((imgs) => {
      if (cancelled) return;
      setStickerImages((map) => ({
        ...map,
        ...Object.fromEntries(library.map(([id], i) => [id, imgs[i]])),
      }));
    });
    loadImage(LOGO_URL).then((img) => !cancelled && setLogoImage(img));

    // Canvas text only uses web fonts once they're loaded
    Promise.all([
      document.fonts?.load("italic 500 100px Fraunces"),
      document.fonts?.load("500 26px 'JetBrains Mono'"),
    ])
      .catch(() => {})
      .finally(() => !cancelled && setFontsReady(true));
    return () => {
      cancelled = true;
    };
  }, []);

  /* ----- Load the selected template and its stickers ----- */
  useEffect(() => {
    if (!selectedTemplate) return;
    let cancelled = false;
    const { image: src, dimensions } = selectedTemplate;

    Promise.all([
      loadImage(src),
      ...(selectedTemplate.assets ?? []).map((asset) =>
        loadImage(asset.image).then((image) => image && { ...asset, image })
      ),
    ]).then(([image, ...assets]) => {
      if (cancelled) return;
      if (!image) {
        console.error("Failed to load template:", selectedTemplate.id);
        return;
      }
      setLoadedTemplate({
        id: selectedTemplate.id,
        image: src.startsWith("data:image/svg")
          ? rasterize(image, dimensions.width, dimensions.height)
          : image,
        assets: assets.filter(Boolean),
      });
    });
    return () => {
      cancelled = true;
    };
  }, [selectedTemplate]);

  /* ----- Fit the stage to the preview area ----- */
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const measure = () =>
      setPreviewBox({
        width: el.clientWidth,
        height: window.innerHeight * 0.85,
      });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [photos]);

  /* ----- Sticker selection (resize / rotate handles) ----- */
  useEffect(() => {
    const transformer = transformerRef.current;
    if (!transformer) return;
    const node = selectedStickerId
      ? stageRef.current?.findOne(`#sticker-${selectedStickerId}`)
      : null;
    transformer.nodes(node ? [node] : []);
    transformer.getLayer()?.batchDraw();
  });

  useEffect(() => {
    if (!selectedStickerId) return;
    const onKeyDown = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        setStickers((list) => list.filter((s) => s.id !== selectedStickerId));
        setSelectedStickerId(null);
      } else if (e.key === "Escape") {
        setSelectedStickerId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedStickerId]);

  /* ----- Undo / redo ----- */
  const editorState = useMemo(
    () => ({
      frameColor,
      frameWidth,
      layout,
      customText,
      customTextPos,
      textColor,
      textFontSize,
      backgroundImage,
      stickers,
      customTexts,
      templateTexts,
      activeAssetIds,
      dateTimeConfig,
      showLogo,
      photoOrder,
      photoStyle,
    }),
    [
      frameColor,
      frameWidth,
      layout,
      customText,
      customTextPos,
      textColor,
      textFontSize,
      backgroundImage,
      stickers,
      customTexts,
      templateTexts,
      activeAssetIds,
      dateTimeConfig,
      showLogo,
      photoOrder,
      photoStyle,
    ]
  );
  const historyKey = `${mode}:${selectedTemplate?.id ?? ""}`;
  const [history, setHistory] = useState({ key: null, entries: [], index: -1 });

  // Record a snapshot shortly after the user stops changing things
  // (so dragging a slider doesn't create 50 undo steps).
  useEffect(() => {
    const timer = setTimeout(() => {
      setHistory((h) => {
        if (h.key !== historyKey) {
          return { key: historyKey, entries: [editorState], index: 0 };
        }
        if (shallowEqual(h.entries[h.index], editorState)) return h;
        const entries = [...h.entries.slice(0, h.index + 1), editorState].slice(
          -MAX_HISTORY
        );
        return { ...h, entries, index: entries.length - 1 };
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [editorState, historyKey]);

  const applySnapshot = (s) => {
    setFrameColor(s.frameColor);
    setFrameWidth(s.frameWidth);
    setLayout(s.layout);
    setCustomText(s.customText);
    setCustomTextPos(s.customTextPos);
    setTextColor(s.textColor);
    setTextFontSize(s.textFontSize);
    setBackgroundImage(s.backgroundImage);
    setStickers(s.stickers);
    setCustomTexts(s.customTexts);
    setTemplateTexts(s.templateTexts);
    setActiveAssetIds(s.activeAssetIds);
    setDateTimeConfig(s.dateTimeConfig);
    setShowLogo(s.showLogo);
    setPhotoOrder(s.photoOrder);
    setPhotoStyle(s.photoStyle);
  };

  const canUndo = history.key === historyKey && history.index > 0;
  const canRedo =
    history.key === historyKey && history.index < history.entries.length - 1;

  const undo = () => {
    if (!canUndo) return;
    applySnapshot(history.entries[history.index - 1]);
    setHistory((h) => ({ ...h, index: h.index - 1 }));
  };

  const redo = () => {
    if (!canRedo) return;
    applySnapshot(history.entries[history.index + 1]);
    setHistory((h) => ({ ...h, index: h.index + 1 }));
  };

  if (!sourceImages?.length) {
    // Opened /final directly (or refreshed): there are no photos to edit.
    return <Navigate to="/cheers" replace />;
  }

  /* ----- Derived values ----- */
  // Christmas edition: Canva frames, then HD frames, then the other seasonal ones
  const rank = (t) =>
    t.priority ?? (t.featured ? 2 : t.id.startsWith("christmas") ? 1 : 0);
  const framesFor = (vertical) =>
    templates
      .filter((t) => t.photoCount === photoCount && isVertical(t) === vertical)
      .sort((a, b) => rank(b) - rank(a));
  const framesByOrientation = {
    vertical: framesFor(true),
    horizontal: framesFor(false),
  };
  // Vertical frames are the default; fall back if a count has none
  const preferredOrientation =
    orientation ??
    (selectedTemplate
      ? isVertical(selectedTemplate)
        ? "vertical"
        : "horizontal"
      : "vertical");
  const activeOrientation =
    framesByOrientation[preferredOrientation].length > 0
      ? preferredOrientation
      : preferredOrientation === "vertical"
        ? "horizontal"
        : "vertical";
  const matchingTemplates = framesByOrientation[activeOrientation];
  const orientationOptions = [
    { value: "vertical", label: `Vertical · ${framesByOrientation.vertical.length}` },
    { value: "horizontal", label: `Horizontal · ${framesByOrientation.horizontal.length}` },
  ];
  const templateReady =
    mode === "template" &&
    selectedTemplate &&
    loadedTemplate?.id === selectedTemplate.id;
  const canExport = mode !== "template" || templateReady;
  const customLayout = getCustomLayout(layout, photoCount, frameWidth);

  // Card colour for the arch / stitched photo styles
  const templateMat = templateReady ? matColorOf(selectedTemplate, loadedTemplate.image) : "#ffffff";

  const baseSize =
    mode === "template" && selectedTemplate
      ? selectedTemplate.dimensions
      : { width: customLayout.width, height: customLayout.height };
  const scale =
    previewBox.width > 0
      ? Math.min(
          1,
          previewBox.width / baseSize.width,
          previewBox.height / baseSize.height
        )
      : 1;
  // Big (HD) frames get proportionally bigger date stamp, text and stickers
  const uiScale = Math.max(1, Math.min(baseSize.width, baseSize.height) / 420);
  const dateScale = Math.min(uiScale, 1.8);

  /* ----- Actions ----- */
  const selectTemplate = (template) => {
    setSelectedTemplate(template);
    setMode("template");
    setActiveAssetIds([]);
    setPhotoStyle(template.photoStyle ?? "original");
    setSelectedStickerId(null);
    setDateTimeConfig((c) => ({
      ...c,
      position: template.datePosition ?? DEFAULT_DATE_TIME.position,
    }));
    setTemplateTexts(
      (template.textOptions ?? []).map((t) => ({
        ...t,
        text: t.defaultText,
        baseFontSize: t.fontSize,
      }))
    );
  };

  const changeMode = (value) => {
    setSelectedStickerId(null);
    if (value === "custom") setMode("custom");
    else if (selectedTemplate) setMode("template");
    else if (matchingTemplates[0]) selectTemplate(matchingTemplates[0]);
  };

  const changeOrientation = (value) => {
    setOrientation(value);
    const first = framesByOrientation[value][0];
    if (first && (!selectedTemplate || isVertical(selectedTemplate) !== (value === "vertical")))
      selectTemplate(first);
  };

  const toggleAsset = (id) =>
    setActiveAssetIds((ids) =>
      ids.includes(id) ? ids.filter((a) => a !== id) : [...ids, id]
    );

  const updateTemplateText = (index, patch) =>
    setTemplateTexts((texts) =>
      texts.map((t, i) => (i === index ? { ...t, ...patch } : t))
    );

  const addCustomText = () =>
    setCustomTexts((texts) => [
      ...texts,
      {
        id: Date.now(),
        text: "New Text",
        x: 50 * uiScale,
        y: 50 * uiScale,
        color: "#000000",
        fontSize: Math.round(20 * uiScale),
      },
    ]);

  const updateCustomText = (id, patch) =>
    setCustomTexts((texts) =>
      texts.map((t) => (t.id === id ? { ...t, ...patch } : t))
    );

  const removeCustomText = (id) =>
    setCustomTexts((texts) => texts.filter((t) => t.id !== id));

  const addSticker = (stickerId) => {
    const size = Math.round(Math.min(baseSize.width, baseSize.height) * 0.28);
    const id = Date.now();
    setStickers((list) => [
      ...list,
      {
        id,
        stickerId,
        x: size / 2 + Math.random() * (baseSize.width - size),
        y: size / 2 + Math.random() * (baseSize.height - size),
        size,
        rotation: Math.random() * 30 - 15,
      },
    ]);
    setSelectedStickerId(id);
  };

  const removeSticker = (id) => {
    setStickers((list) => list.filter((s) => s.id !== id));
    setSelectedStickerId(null);
  };

  const updateSticker = (id, patch) =>
    setStickers((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  // Clicking empty canvas clears the sticker selection
  const handleStagePointerDown = (e) => {
    const target = e.target;
    if (target.hasName("sticker")) return;
    if (target.getParent()?.getClassName() === "Transformer") return;
    setSelectedStickerId(null);
  };

  const handleBackgroundUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const img = new window.Image();
    img.onload = () => setBackgroundImage(img);
    img.src = URL.createObjectURL(file);
  };

  const fileName = `camcy-strip-${selectedTemplate && mode === "template" ? selectedTemplate.id : "custom"}.png`;
  // Export at full resolution no matter how small it's shown on screen:
  // HD frames at exactly their size (e.g. 1920×1080), small strips at 2×.
  // HD frames (1920×1080 or 1080×1920) export 1:1, small classic ones at 2×
  const exportPixelRatio =
    (Math.max(baseSize.width, baseSize.height) >= HD_WIDTH ? 1 : 2) / scale;

  // Selection handles must never end up in the exported image
  const exportStage = async (fn) => {
    const transformer = transformerRef.current;
    transformer?.hide();
    try {
      return await fn(stageRef.current);
    } finally {
      transformer?.show();
    }
  };

  const downloadStrip = async () => {
    if (!stageRef.current) return;
    const url = await exportStage((stage) =>
      stage.toDataURL({ mimeType: "image/png", pixelRatio: exportPixelRatio })
    );
    const link = document.createElement("a");
    link.download = fileName;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const saveBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = name;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  const activeStoryTheme =
    storyTheme ?? storyThemeFor(mode === "template" ? selectedTemplate?.id : null);
  const storyFileName = fileName.replace("camcy-strip-", "camcy-story-");

  // The strip centred on a 1080×1920 Canva story background
  const makeStory = async () => {
    const strip = await exportStage((stage) =>
      stage.toCanvas({ pixelRatio: exportPixelRatio })
    );
    return buildStoryImage(strip, activeStoryTheme);
  };

  const saveStory = async () => {
    if (!stageRef.current || sharing) return;
    setSharing(true);
    try {
      saveBlob(await makeStory(), storyFileName);
      setNotice({ text: "Story image saved (1080×1920)." });
    } catch (error) {
      console.error(error);
      setNotice({ text: "Couldn't make the story image. Try again." });
    } finally {
      setSharing(false);
    }
  };

  // Phones: share sheet → Instagram → Story, with the image already attached.
  // Otherwise: save the story image and open Instagram to post it from there.
  const shareToStory = async () => {
    if (!stageRef.current || sharing) return;
    setSharing(true);
    setNotice(null);
    try {
      const blob = await makeStory();
      const file = new File([blob], storyFileName, { type: "image/png" });

      if (isMobile() && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
          return;
        } catch (err) {
          if (err.name === "AbortError") return; // closed the share sheet
          // e.g. the tap "expired" while the image was being made: fall through
        }
      }

      saveBlob(blob, storyFileName);
      if (isMobile()) {
        const opened = await openInstagramApp();
        setNotice(
          opened
            ? { text: "Story image saved. Pick it from your gallery in Instagram." }
            : { text: "Story image saved, but the Instagram app didn't open.", link: true }
        );
      } else {
        window.open("https://www.instagram.com/", "_blank", "noopener");
        setNotice({
          text: "Story image saved. Instagram only posts stories from the phone app, so send it to your phone or open Camcy there.",
        });
      }
    } catch (error) {
      console.error(error);
      setNotice({ text: "Couldn't make the story image. Try again." });
    } finally {
      setSharing(false);
    }
  };

  const shareWhatsApp = async () => {
    if (!stageRef.current) return;
    setNotice(null);
    const blob = await exportStage((stage) =>
      stage.toBlob({ mimeType: "image/png", pixelRatio: exportPixelRatio })
    );
    const file = new File([blob], fileName, { type: "image/png" });

    if (isMobile() && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: "Camcy Booth",
          text: "Check out my photo strip!",
        });
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }

    // Download the image, then open WhatsApp to attach it.
    saveBlob(blob, fileName);
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        "Check out my photo strip from Camcy Booth! https://camcybooth.vercel.app"
      )}`,
      "_blank",
      "noopener"
    );
    setNotice({ text: "Strip downloaded. Attach it in the WhatsApp chat." });
  };

  /* ----- Canvas pieces ----- */
  const renderDateTime = () => {
    if (!dateTimeConfig.show) return null;
    const c = dateTimeConfig;
    const date = capturedAt.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    const time = capturedAt.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <Group
        x={c.position.x}
        y={c.position.y}
        scaleX={dateScale}
        scaleY={dateScale}
        draggable
        onDragEnd={(e) =>
          setDateTimeConfig((prev) => ({
            ...prev,
            position: { x: e.target.x(), y: e.target.y() },
          }))
        }
      >
        <Rect
          width={c.width}
          height={c.dateFontSize + c.timeFontSize + c.padding * 3}
          fill={c.backgroundColor}
          opacity={c.backgroundOpacity}
          cornerRadius={c.cornerRadius}
        />
        <Text
          text={date.toUpperCase()}
          x={c.padding}
          y={c.padding}
          fontSize={c.dateFontSize}
          fontFamily="JetBrains Mono, monospace"
          letterSpacing={0.5}
          fill={c.textColor}
          width={c.width - c.padding * 2}
          align="center"
        />
        <Text
          text={time}
          x={c.padding}
          y={c.dateFontSize + c.padding * 2}
          fontSize={c.timeFontSize}
          fill={c.textColor}
          fontFamily="Fraunces, serif"
          fontStyle="italic 500"
          width={c.width - c.padding * 2}
          align="center"
        />
      </Group>
    );
  };

  const renderCustomTexts = () =>
    customTexts.map((text) => (
      <Text
        key={text.id}
        x={text.x}
        y={text.y}
        text={text.text}
        fontSize={text.fontSize}
        fill={text.color}
        fontStyle="bold"
        draggable
        onDragEnd={(e) =>
          updateCustomText(text.id, { x: e.target.x(), y: e.target.y() })
        }
      />
    ));

  // Which slot is under the pointer (in strip pixels), or -1
  const slotUnderPointer = (slots) => {
    const point = stageRef.current?.getPointerPosition();
    if (!point) return -1;
    const x = point.x / scale;
    const y = point.y / scale;
    return slots.findIndex(
      (s, i) =>
        i < photos.length && x >= s.x && x <= s.x + s.width && y >= s.y && y <= s.y + s.height
    );
  };

  const swapPhotos = (a, b) => {
    setPhotoOrder((order) => {
      const next = [...order];
      [next[a], next[b]] = [next[b], next[a]];
      return next;
    });
    setHasSwapped(true);
  };

  const setCursor = (cursor) => {
    const container = stageRef.current?.container();
    if (container) container.style.cursor = cursor;
  };

  // Photos can be dragged onto another slot to swap places
  const photoDragProps = (i, slots, rest) => ({
    draggable: photos.length > 1,
    onMouseEnter: () => setCursor("grab"),
    onMouseLeave: () => setCursor(""),
    onDragStart: (e) => {
      const node = e.target;
      node.setAttr("restZ", node.zIndex());
      node.moveToTop(); // float above the frame while dragging
      node.opacity(0.85);
      setCursor("grabbing");
      setSelectedStickerId(null);
    },
    onDragMove: () => {
      const target = slotUnderPointer(slots);
      const next = target >= 0 && target !== i ? target : null;
      if (next !== dropSlot) setDropSlot(next);
    },
    onDragEnd: (e) => {
      const node = e.target;
      const target = slotUnderPointer(slots);
      node.opacity(1);
      node.position(rest); // snap back; the swap re-renders it
      node.zIndex(node.getAttr("restZ"));
      setCursor("grab");
      setDropSlot(null);
      if (target >= 0 && target !== i) swapPhotos(i, target);
    },
  });

  // One photo drawn in the chosen photo style (card, tilt, tape, clip...)
  const renderStyledPhoto = (img, slot, i, slots, spec, mat) => {
    const centre = { x: slot.x + slot.width / 2, y: slot.y + slot.height / 2 };
    const { card, photo, clip, tapes = [], stitch } = spec;
    const short = Math.min(slot.width, slot.height);
    return (
      <Group
        key={i}
        x={centre.x}
        y={centre.y}
        rotation={spec.rotation}
        {...photoDragProps(i, slots, centre)}
      >
        <Rect
          x={card.x}
          y={card.y}
          width={card.width}
          height={card.height}
          fill={card.fill}
          cornerRadius={card.radius}
          shadowEnabled={!!card.shadow}
          shadowColor="#000"
          shadowBlur={short * 0.05}
          shadowOffsetY={short * 0.015}
          shadowOpacity={0.3}
        />
        <Group clipFunc={clip ? (ctx) => archPath(ctx, photo, clip.radius) : undefined}>
          <KonvaImage
            image={img}
            x={photo.x}
            y={photo.y}
            width={photo.width}
            height={photo.height}
            crop={coverCrop(img, photo.width, photo.height)}
            cornerRadius={photo.radius}
          />
        </Group>
        {stitch && (
          <Rect
            x={stitch.x}
            y={stitch.y}
            width={stitch.width}
            height={stitch.height}
            cornerRadius={stitch.radius}
            stroke={contrastInk(mat)}
            strokeWidth={stitch.strokeWidth}
            dash={[stitch.strokeWidth * 3, stitch.strokeWidth * 2]}
            listening={false}
          />
        )}
        {tapes.map((t, k) => (
          <Rect
            key={k}
            x={t.x}
            y={t.y}
            width={t.width}
            height={t.height}
            offsetX={t.width / 2}
            offsetY={t.height / 2}
            rotation={t.rotation}
            fill={t.fill}
            opacity={0.85}
            listening={false}
          />
        ))}
      </Group>
    );
  };

  const renderPhotos = (slots, cornerRadius, cover = NO_PAD, mat = "#ffffff") => {
    const highlight = dropSlot !== null ? slots[dropSlot] : null;
    const stroke = Math.max(3, baseSize.width / 160);
    return (
      <>
        {slots.slice(0, photos.length).map((slot, i) => {
          const img = photos[photoOrder[i]] ?? photos[i];
          if (!img) return null;
          const spec = photoStyleSpec(photoStyle, slot, i, cover, mat);
          if (spec) return renderStyledPhoto(img, slot, i, slots, spec, mat);
          return (
            <KonvaImage
              key={i}
              image={img}
              x={slot.x}
              y={slot.y}
              width={slot.width}
              height={slot.height}
              crop={coverCrop(img, slot.width, slot.height)}
              cornerRadius={cornerRadius}
              {...photoDragProps(i, slots, { x: slot.x, y: slot.y })}
            />
          );
        })}
        <Rect
          visible={!!highlight}
          x={highlight?.x ?? 0}
          y={highlight?.y ?? 0}
          width={highlight?.width ?? 0}
          height={highlight?.height ?? 0}
          stroke="#c8322f"
          strokeWidth={stroke}
          dash={[stroke * 3, stroke * 2]}
          fill="rgba(200, 50, 47, 0.18)"
          cornerRadius={cornerRadius}
          listening={false}
        />
      </>
    );
  };

  const renderCustomStrip = () => {
    const { width, height, slots } = customLayout;
    const footerTop = height - frameWidth - PHOTO_GAP - FOOTER_HEIGHT;
    // Small logo + caption, centred together in the footer
    const logoSize = Math.round(textFontSize * 1.6);
    const withLogo = showLogo && logoImage;
    const logoSpace = withLogo ? logoSize + 8 : 0;
    const footerLeft = (width - measureText(customText, textFontSize) - logoSpace) / 2;
    const footerMid = footerTop + PHOTO_GAP + FOOTER_HEIGHT / 2;
    const textPos = customTextPos ?? {
      x: footerLeft + logoSpace,
      y: footerMid - textFontSize / 2,
    };

    return (
      <Group>
        <Rect width={width} height={height} fill={frameColor} cornerRadius={5} />
        {backgroundImage && (
          <KonvaImage
            image={backgroundImage}
            width={width}
            height={height}
            crop={coverCrop(backgroundImage, width, height)}
            cornerRadius={5}
          />
        )}

        {renderPhotos(slots, 4, NO_PAD, frameColor)}

        <Text
          text={customText}
          x={textPos.x}
          y={textPos.y}
          fontSize={textFontSize}
          fontStyle="bold"
          fill={textColor}
          draggable
          onDragEnd={(e) => setCustomTextPos({ x: e.target.x(), y: e.target.y() })}
        />

        {withLogo && (
          <KonvaImage
            image={logoImage}
            x={footerLeft}
            y={footerMid - logoSize / 2}
            width={logoSize}
            height={logoSize}
          />
        )}

        {renderDateTime()}
        {renderCustomTexts()}
      </Group>
    );
  };

  const renderStickers = () =>
    stickers.map((sticker) => {
      const image = stickerImages[sticker.stickerId];
      if (!image) return null;
      return (
        <KonvaImage
          key={sticker.id}
          id={`sticker-${sticker.id}`}
          name="sticker"
          image={image}
          x={sticker.x}
          y={sticker.y}
          width={sticker.size}
          height={sticker.size}
          offsetX={sticker.size / 2}
          offsetY={sticker.size / 2}
          rotation={sticker.rotation}
          draggable
          onPointerDown={() => setSelectedStickerId(sticker.id)}
          onDragEnd={(e) => updateSticker(sticker.id, e.target.position())}
          onTransformEnd={(e) => {
            const node = e.target;
            const size = Math.max(20, sticker.size * node.scaleX());
            node.scaleX(1);
            node.scaleY(1);
            updateSticker(sticker.id, {
              x: node.x(),
              y: node.y(),
              size,
              rotation: node.rotation(),
            });
          }}
          onDblClick={() => removeSticker(sticker.id)}
          onDblTap={() => removeSticker(sticker.id)}
        />
      );
    });

  const renderTemplateStrip = () => {
    const { dimensions, photoPositions } = selectedTemplate;
    return (
      <Group>
        <KonvaImage
          image={loadedTemplate.image}
          width={dimensions.width}
          height={dimensions.height}
          cornerRadius={3}
        />

        {renderPhotos(photoPositions, 3, selectedTemplate.slotPad ?? NO_PAD, templateMat)}

        {loadedTemplate.assets
          .filter((asset) => activeAssetIds.includes(asset.id))
          .map((asset) => (
            <KonvaImage
              key={asset.id}
              image={asset.image}
              x={asset.x}
              y={asset.y}
              width={asset.width}
              height={asset.height}
            />
          ))}

        {showLogo && logoImage && selectedTemplate.logo && (
          <KonvaImage
            image={logoImage}
            x={selectedTemplate.logo.x}
            y={selectedTemplate.logo.y}
            width={selectedTemplate.logo.size}
            height={selectedTemplate.logo.size}
          />
        )}

        {templateTexts.map((t, i) => (
          <Text
            key={t.id}
            x={t.x}
            y={t.y}
            text={t.text}
            width={t.width}
            align={t.align}
            fontSize={t.fontSize}
            fontFamily={t.fontFamily}
            fontStyle={t.fontStyle ?? "bold"}
            lineHeight={t.lineHeight ?? 1}
            letterSpacing={t.letterSpacing ?? 0}
            fill={t.color}
            draggable
            onDragEnd={(e) =>
              updateTemplateText(i, { x: e.target.x(), y: e.target.y() })
            }
          />
        ))}

        {renderCustomTexts()}
        {renderDateTime()}
      </Group>
    );
  };

  const modeOptions = [
    { value: "custom", label: "Custom" },
    { value: "template", label: "Template" },
  ];

  /* ----- Render ----- */
  return (
    <div className="relative min-h-screen bg-ink text-cream">
      <Snow />

      {photos === null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90">
          <div className="flex flex-col items-center gap-4">
            <Logo className="h-16 w-16 animate-pulse" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
              Developing your photos...
            </p>
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <TopBar step={2} />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Preview */}
          <main className="self-start lg:sticky lg:top-6 lg:order-2">
            <div className="mb-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/cheers", { state: { images: sourceImages } })}
                aria-label="Retake"
              >
                <ChevronLeft size={14} /> <span className="hidden min-[380px]:inline">Retake</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={undo} disabled={!canUndo} aria-label="Undo">
                <RotateCcw size={14} />
              </Button>
              <Button variant="ghost" size="sm" onClick={redo} disabled={!canRedo} aria-label="Redo">
                <RotateCw size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto"
                onClick={() => {
                  preloadStoryThemes();
                  setShowShareOptions((v) => !v);
                }}
                aria-expanded={showShareOptions}
                aria-label="Share"
              >
                <Share2 size={14} /> <span className="hidden sm:inline">Share</span>
              </Button>
              <Button size="sm" onClick={downloadStrip} disabled={!canExport}>
                <Download size={14} /> Download
              </Button>
            </div>

            {showShareOptions && (
              <div className="mb-3 space-y-3 rounded-xl border border-cream/10 bg-ink-2 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" onClick={shareToStory} disabled={sharing || !canExport}>
                    <Instagram size={14} /> {sharing ? "Making story..." : "Instagram Story"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={saveStory}
                    disabled={sharing || !canExport}
                  >
                    <Download size={14} /> Save story image
                  </Button>
                  <Button variant="ghost" size="sm" onClick={shareWhatsApp} disabled={!canExport}>
                    <MessageSquare size={14} /> WhatsApp
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Label>Story background</Label>
                  <Segmented
                    options={STORY_THEMES}
                    value={activeStoryTheme}
                    onChange={setStoryTheme}
                  />
                </div>
                {notice && (
                  <p role="status" className="text-xs text-cream/60">
                    {notice.text}{" "}
                    {notice.link && (
                      <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cream underline underline-offset-2"
                      >
                        Open instagram.com
                      </a>
                    )}
                  </p>
                )}
              </div>
            )}

            <div className="bg-dots flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl border border-cream/10 bg-ink-2 p-4 sm:p-8 lg:flex-row lg:gap-6">
              <div ref={previewRef} className="flex w-full min-w-0 flex-1 justify-center">
                {photos && (mode === "custom" || templateReady) ? (
                  <div className="shadow-[0_30px_70px_-25px_rgba(0,0,0,0.95)]">
                    <Stage
                      ref={stageRef}
                      width={baseSize.width * scale}
                      height={baseSize.height * scale}
                      scaleX={scale}
                      scaleY={scale}
                      onMouseDown={handleStagePointerDown}
                      onTouchStart={handleStagePointerDown}
                    >
                      {/* Remount once web fonts load so text is measured with them */}
                      <Layer key={fontsReady ? "fonts" : "fallback"}>
                        {mode === "template" ? renderTemplateStrip() : renderCustomStrip()}
                        {renderStickers()}
                        <Transformer
                          ref={transformerRef}
                          keepRatio
                          rotationSnaps={[0, 90, 180, 270]}
                          enabledAnchors={["top-left", "top-right", "bottom-left", "bottom-right"]}
                          anchorSize={12}
                          anchorCornerRadius={6}
                          anchorFill="#f2e8d5"
                          anchorStroke="#c8322f"
                          borderStroke="#c8322f"
                          borderDash={[6, 4]}
                          boundBoxFunc={(oldBox, newBox) =>
                            newBox.width < 20 || newBox.height < 20 ? oldBox : newBox
                          }
                        />
                      </Layer>
                    </Stage>
                  </div>
                ) : (
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40">
                    Loading strip...
                  </p>
                )}
              </div>
              {photos?.length > 1 && (mode === "custom" || templateReady) && (
                <DragHint done={hasSwapped} />
              )}
            </div>
          </main>

          {/* Controls */}
          <aside className="space-y-3 lg:order-1">
            <h1 className="pb-1 font-display text-3xl">Finish your strip</h1>

            <Segmented
              options={modeOptions}
              value={mode}
              onChange={changeMode}
            />

            {mode === "template" ? (
              <>
                <Panel title={`Frames for ${photoCount} photos`}>
                  {framesByOrientation.vertical.length > 0 &&
                    framesByOrientation.horizontal.length > 0 && (
                      <div className="mb-3">
                        <Segmented
                          options={orientationOptions}
                          value={activeOrientation}
                          onChange={changeOrientation}
                        />
                      </div>
                    )}
                  <div
                    className={`grid gap-2 ${
                      activeOrientation === "vertical"
                        ? "grid-cols-3 sm:grid-cols-4"
                        : "grid-cols-2 sm:grid-cols-3"
                    }`}
                  >
                    {matchingTemplates.map((template) => {
                      const selected = selectedTemplate?.id === template.id;
                      const xmas = isChristmas(template);
                      return (
                        <button
                          key={template.id}
                          onClick={() => selectTemplate(template)}
                          aria-pressed={selected}
                          title={xmas ? `${template.name} · Christmas edition` : template.name}
                          className={`overflow-hidden rounded-lg border text-left transition-colors ${
                            xmas ? "bg-linear-to-b from-booth/25 to-booth/5" : ""
                          } ${
                            selected
                              ? "border-booth ring-1 ring-booth"
                              : xmas
                                ? "border-booth/45 hover:border-booth"
                                : "border-cream/10 hover:border-cream/40"
                          }`}
                        >
                          <div
                            className={`relative bg-contain bg-center bg-no-repeat ${
                              xmas ? "bg-booth/10" : "bg-ink-3"
                            } ${
                              activeOrientation === "vertical" ? "aspect-[9/16]" : "aspect-video"
                            }`}
                            style={{ backgroundImage: `url("${template.image}")` }}
                          >
                            <SlotHint template={template} />
                          </div>
                          <span
                            className={`flex items-center gap-1 px-2 py-1.5 text-xs ${
                              xmas ? "text-cream" : "text-cream/80"
                            }`}
                          >
                            {xmas && (
                              <span aria-hidden="true" className="shrink-0 text-[10px] text-booth">
                                ✦
                              </span>
                            )}
                            <span className="truncate">{template.name}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Panel>

                {selectedTemplate?.assets?.length > 0 && (
                  <Panel title="Frame stickers">
                    <div className="grid grid-cols-3 gap-2">
                      {selectedTemplate.assets.map((asset) => {
                        const active = activeAssetIds.includes(asset.id);
                        return (
                          <button
                            key={asset.id}
                            onClick={() => toggleAsset(asset.id)}
                            aria-pressed={active}
                            className={`flex flex-col items-center rounded-lg border p-1.5 transition-colors ${
                              active
                                ? "border-booth bg-booth/15"
                                : "border-cream/10 hover:border-cream/40"
                            }`}
                          >
                            <div
                              className="h-11 w-full bg-contain bg-center bg-no-repeat"
                              style={{ backgroundImage: `url("${asset.preview}")` }}
                            />
                            <span className="mt-1 text-center text-[11px] text-cream/70">
                              {formatAssetName(asset.id)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </Panel>
                )}

                {templateTexts.length > 0 && (
                  <Panel icon={Type} title="Frame text">
                    {templateTexts.map((t, i) => (
                      <div key={t.id} className="space-y-2">
                        <textarea
                          rows={t.text.split("\n").length}
                          value={t.text}
                          onChange={(e) => updateTemplateText(i, { text: e.target.value })}
                          className={`${INPUT_CLASS} resize-none`}
                        />
                        <TextStyleRow
                          color={t.color}
                          fontSize={t.fontSize}
                          max={Math.max(40, (t.baseFontSize ?? t.fontSize) * 2)}
                          onChange={(patch) => updateTemplateText(i, patch)}
                        />
                      </div>
                    ))}
                  </Panel>
                )}
              </>
            ) : (
              <>
                <Panel title="Layout & frame">
                  <Segmented
                    options={[
                      { value: "vertical", label: "Vertical" },
                      { value: "horizontal", label: "Horizontal" },
                    ]}
                    value={layout}
                    onChange={(value) => {
                      setLayout(value);
                      setCustomTextPos(null);
                    }}
                  />
                  <div className="flex items-center gap-3">
                    <ColorField label="Frame color" value={frameColor} onChange={setFrameColor} />
                    <span className="font-mono text-xs text-cream/50">{frameColor}</span>
                  </div>
                  <RangeField
                    label="Frame width"
                    value={frameWidth}
                    min={0}
                    max={60}
                    onChange={(v) => {
                      setFrameWidth(v);
                      setCustomTextPos(null);
                    }}
                  />
                </Panel>

                <Panel icon={Type} title="Caption">
                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className={INPUT_CLASS}
                    placeholder="Write something"
                  />
                  <TextStyleRow
                    color={textColor}
                    fontSize={textFontSize}
                    onChange={(patch) => {
                      if (patch.color !== undefined) setTextColor(patch.color);
                      if (patch.fontSize !== undefined) setTextFontSize(patch.fontSize);
                    }}
                  />
                </Panel>

                <Panel icon={ImageIcon} title="Background image">
                  <div className="flex gap-2">
                    <label className={buttonClass("ghost", "sm", "cursor-pointer")}>
                      <Upload size={12} /> Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBackgroundUpload}
                        className="hidden"
                      />
                    </label>
                    {backgroundImage && (
                      <Button variant="ghost" size="sm" onClick={() => setBackgroundImage(null)}>
                        <X size={12} /> Remove
                      </Button>
                    )}
                  </div>
                </Panel>

              </>
            )}

            <Panel title="Photo style">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {PHOTO_STYLES.map((style) => {
                  const active = photoStyle === style.value;
                  return (
                    <button
                      key={style.value}
                      onClick={() => setPhotoStyle(style.value)}
                      aria-pressed={active}
                      className={`flex flex-col items-center gap-1 rounded-lg border p-1.5 transition-colors ${
                        active ? "border-booth bg-booth/15" : "border-cream/10 hover:border-cream/40"
                      }`}
                    >
                      <PhotoStyleIcon style={style.value} />
                      <span className="text-[11px] text-cream/70">{style.label}</span>
                    </button>
                  );
                })}
              </div>
            </Panel>

            <Panel
              icon={Smile}
              title="Stickers"
              action={
                selectedStickerId && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSticker(selectedStickerId)}
                  >
                    <Trash2 size={12} /> Remove
                  </Button>
                )
              }
            >
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  ...(logoSrc ? [{ id: LOGO_STICKER_ID, label: "Camcy logo", src: logoSrc }] : []),
                  ...STICKER_LIBRARY,
                ].map((sticker) => (
                  <button
                    key={sticker.id}
                    onClick={() => addSticker(sticker.id)}
                    title={sticker.label}
                    aria-label={`Add ${sticker.label} sticker`}
                    className="aspect-square rounded-lg p-1 transition-colors hover:bg-cream/10"
                  >
                    <img src={sticker.src} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
              <p className="text-xs text-cream/45">
                Tap a sticker on the strip to resize or rotate it. Delete key or
                double-click removes it.
              </p>
            </Panel>

            {/* Frames without a logo slot (Canva / classic) have it baked in or none at all */}
            {(mode === "custom" || selectedTemplate?.logo) && (
              <Panel title="Logo">
                <label className="flex items-center gap-3 text-sm text-cream/80">
                  <input
                    type="checkbox"
                    checked={showLogo}
                    onChange={(e) => setShowLogo(e.target.checked)}
                    className="h-4 w-4 accent-booth"
                  />
                  <Logo className="h-7 w-7" />
                  Show the Camcy logo on the strip
                </label>
              </Panel>
            )}

            <DateTimeControls config={dateTimeConfig} onChange={setDateTimeConfig} />

            <ExtraTextControls
              texts={customTexts}
              maxFontSize={Math.round(40 * uiScale)}
              onAdd={addCustomText}
              onUpdate={updateCustomText}
              onRemove={removeCustomText}
            />
          </aside>
        </div>

        <Credit className="mt-16" />
      </div>
    </div>
  );
}
