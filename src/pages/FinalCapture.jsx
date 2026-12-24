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
} from "lucide-react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { templates, isVertical } from "../data/templates";
import { loadFilteredImage } from "../utils/filters";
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

const formatAssetName = (id) =>
  id.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const shallowEqual = (a, b) =>
  !!a && !!b && Object.keys(a).every((key) => Object.is(a[key], b[key]));

/* ---------- Small UI pieces ---------- */

const INPUT_CLASS =
  "w-full rounded-lg border border-cream/10 bg-ink-3 px-3 py-2 text-sm text-cream outline-none focus:border-cream/40";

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
  const [customText, setCustomText] = useState("camcy photo booth");
  const [customTextPos, setCustomTextPos] = useState(null);
  const [textColor, setTextColor] = useState("#333333");
  const [textFontSize, setTextFontSize] = useState(20);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [stickers, setStickers] = useState([]);
  const [customTexts, setCustomTexts] = useState([]);
  const [templateTexts, setTemplateTexts] = useState([]);
  const [activeAssetIds, setActiveAssetIds] = useState([]);
  const [dateTimeConfig, setDateTimeConfig] = useState(DEFAULT_DATE_TIME);
  const [showLogo, setShowLogo] = useState(true);

  const [showShareOptions, setShowShareOptions] = useState(false);
  const [notice, setNotice] = useState("");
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
  const customLayout = getCustomLayout(layout, photoCount, frameWidth);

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

  const shareStrip = async (platform) => {
    if (!stageRef.current) return;
    setNotice("");
    const blob = await exportStage((stage) =>
      stage.toBlob({ mimeType: "image/png", pixelRatio: exportPixelRatio })
    );
    const file = new File([blob], fileName, { type: "image/png" });

    // Mobile browsers can hand the image straight to Instagram / WhatsApp.
    if (navigator.canShare?.({ files: [file] })) {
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

    // Desktop fallback: download the image, then open the app to attach it.
    downloadStrip();
    if (platform === "whatsapp") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(
          "Check out my photo strip from Camcy Booth! https://camcybooth.vercel.app"
        )}`,
        "_blank"
      );
      setNotice("Strip downloaded — attach it in the WhatsApp chat.");
    } else {
      window.open("https://www.instagram.com/", "_blank");
      setNotice("Strip downloaded — upload it to your Instagram story or post.");
    }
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

  const renderPhoto = (img, slot, index, cornerRadius) => (
    <KonvaImage
      key={index}
      image={img}
      x={slot.x}
      y={slot.y}
      width={slot.width}
      height={slot.height}
      crop={coverCrop(img, slot.width, slot.height)}
      cornerRadius={cornerRadius}
    />
  );

  const renderCustomStrip = () => {
    const { width, height, slots } = customLayout;
    const footerTop = height - frameWidth - PHOTO_GAP - FOOTER_HEIGHT;
    const textPos = customTextPos ?? {
      x: frameWidth,
      y: footerTop + PHOTO_GAP + (FOOTER_HEIGHT - textFontSize) / 2,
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

        {photos.map((img, i) => slots[i] && renderPhoto(img, slots[i], i, 4))}

        <Text
          text={customText}
          x={textPos.x}
          y={textPos.y}
          width={width - frameWidth * 2}
          fontSize={textFontSize}
          fontStyle="bold"
          fill={textColor}
          align="center"
          draggable
          onDragEnd={(e) => setCustomTextPos({ x: e.target.x(), y: e.target.y() })}
        />

        {showLogo && logoImage && (
          <KonvaImage
            image={logoImage}
            x={width - frameWidth - PHOTO_GAP - (FOOTER_HEIGHT - 12)}
            y={footerTop + PHOTO_GAP + 6}
            width={FOOTER_HEIGHT - 12}
            height={FOOTER_HEIGHT - 12}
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

        {photos.map((img, i) => photoPositions[i] && renderPhoto(img, photoPositions[i], i, 3))}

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

        <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Preview */}
          <main className="self-start lg:sticky lg:top-6 lg:order-2">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/cheers", { state: { images: sourceImages } })}
              >
                <ChevronLeft size={14} /> Retake
              </Button>
              <Button variant="ghost" size="sm" onClick={undo} disabled={!canUndo} aria-label="Undo">
                <RotateCcw size={14} />
              </Button>
              <Button variant="ghost" size="sm" onClick={redo} disabled={!canRedo} aria-label="Redo">
                <RotateCw size={14} />
              </Button>
              <div className="flex-1" />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowShareOptions((v) => !v)}
                aria-expanded={showShareOptions}
              >
                <Share2 size={14} /> Share
              </Button>
              <Button
                size="sm"
                onClick={downloadStrip}
                disabled={mode === "template" && !templateReady}
              >
                <Download size={14} /> Download
              </Button>
            </div>

            {showShareOptions && (
              <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-cream/10 bg-ink-2 p-2">
                <Button variant="ghost" size="sm" onClick={() => shareStrip("instagram")}>
                  <Instagram size={14} /> Instagram
                </Button>
                <Button variant="ghost" size="sm" onClick={() => shareStrip("whatsapp")}>
                  <MessageSquare size={14} /> WhatsApp
                </Button>
                {notice && <p className="px-2 text-xs text-cream/60">{notice}</p>}
              </div>
            )}

            <div className="bg-dots flex min-h-[50vh] items-center justify-center rounded-2xl border border-cream/10 bg-ink-2 p-4 sm:p-8">
              <div ref={previewRef} className="flex w-full justify-center">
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
                      activeOrientation === "vertical" ? "grid-cols-4" : "grid-cols-3"
                    }`}
                  >
                    {matchingTemplates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => selectTemplate(template)}
                        aria-pressed={selectedTemplate?.id === template.id}
                        className={`overflow-hidden rounded-lg border text-left transition-colors ${
                          selectedTemplate?.id === template.id
                            ? "border-booth ring-1 ring-booth"
                            : "border-cream/10 hover:border-cream/40"
                        }`}
                      >
                        <div
                          className={`bg-ink-3 bg-contain bg-center bg-no-repeat ${
                            activeOrientation === "vertical" ? "aspect-[9/16]" : "aspect-video"
                          }`}
                          style={{ backgroundImage: `url("${template.image}")` }}
                        />
                        <span className="block truncate px-2 py-1.5 text-xs text-cream/80">
                          {template.name}
                        </span>
                      </button>
                    ))}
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
