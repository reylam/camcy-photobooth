import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Webcam from "react-webcam";
import {
  Upload,
  FlipHorizontal,
  X,
  ArrowRight,
  RotateCcw,
  CameraOff,
  Loader2,
} from "lucide-react";
import useSound from "use-sound";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import shutter from "../assets/shutter.mp3";
import { FILTERS, getFilterCss } from "../utils/filters";
import { EFFECTS } from "../ar/effects";
import { useFaceEffects } from "../ar/useFaceEffects";
import { FACE_ART } from "../art/faceArt";
import {
  Button,
  Credit,
  Label,
  Segmented,
  Snow,
  TopBar,
} from "../components/ui";

const TIMER_OPTIONS = [3, 5, 7, 10].map((s) => ({ value: s, label: `${s}s` }));
const COUNT_VALUES = [2, 3, 4];
const COUNT_OPTIONS = COUNT_VALUES.map((n) => ({ value: n, label: String(n) }));

const readFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const isSmallDevice = () =>
  window.innerWidth < 1024 ||
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export default function Cheer() {
  const navigate = useNavigate();
  const location = useLocation();
  const webcamRef = useRef(null);
  const overlayRef = useRef(null);
  const fileInputRef = useRef(null);

  // Coming back from the editor keeps the photos you already took.
  const [shots, setShots] = useState(() => location.state?.images ?? []);
  const [shotCount, setShotCount] = useState(() => {
    const n = location.state?.images?.length;
    return COUNT_VALUES.includes(n) ? n : 4;
  });
  const [timer, setTimer] = useState(3);
  const [filter, setFilter] = useState("none");
  const [effect, setEffect] = useState("santa");
  const [countdown, setCountdown] = useState(null);
  const [flash, setFlash] = useState(false);
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState("");
  const [mirrored, setMirrored] = useState(true);
  const [cameraError, setCameraError] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [showMobileNote, setShowMobileNote] = useState(isSmallDevice);
  const [playShutter] = useSound(shutter);

  const isFull = shots.length >= shotCount;
  const isCounting = countdown !== null;
  const fxStatus = useFaceEffects(webcamRef, overlayRef, effect);

  const filterRef = useRef(filter);
  const mirroredRef = useRef(mirrored);
  useEffect(() => {
    filterRef.current = filter;
    mirroredRef.current = mirrored;
  }, [filter, mirrored]);

  // Grab the current video frame with the live effect drawn on top
  const captureFrame = () => {
    const video = webcamRef.current?.video;
    if (!video?.videoWidth) return null;
    const { videoWidth: w, videoHeight: h } = video;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (mirroredRef.current) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, w, h);
    const overlay = overlayRef.current;
    if (overlay?.width) ctx.drawImage(overlay, 0, 0, w, h);
    return canvas.toDataURL("image/jpeg", 0.92);
  };
  const captureRef = useRef(captureFrame);
  useEffect(() => {
    captureRef.current = captureFrame;
  });

  const videoConstraints = useMemo(
    () => ({
      aspectRatio: 4 / 3,
      ...(deviceId ? { deviceId: { exact: deviceId } } : { facingMode: "user" }),
    }),
    [deviceId]
  );

  const startCapture = () => {
    if (isFull || isCounting || cameraError || !cameraReady) return;
    setCountdown(timer);
  };

  const resetShots = () => {
    setShots([]);
    setCountdown(null);
  };

  const removeShot = (index) =>
    setShots((list) => list.filter((_, i) => i !== index));

  const changeCount = (n) => {
    setShotCount(n);
    setShots((list) => list.slice(0, n));
  };

  // Countdown, then shutter
  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const timeout = setTimeout(
        () => setCountdown((c) => (c === null ? null : c - 1)),
        1000
      );
      return () => clearTimeout(timeout);
    }

    setCountdown(null);
    const src = captureRef.current();
    if (!src) return;
    playShutter();
    setFlash(true);
    setShots((list) => [...list, { src, filter: filterRef.current }]);
  }, [countdown, playShutter]);

  useEffect(() => {
    if (!flash) return;
    const timeout = setTimeout(() => setFlash(false), 180);
    return () => clearTimeout(timeout);
  }, [flash]);

  // Keyboard: C / Space / selfie-remote volume-up = shoot, R / volume-down = reset
  const shortcutsRef = useRef({});
  useEffect(() => {
    shortcutsRef.current = { startCapture, resetShots };
  });
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (key === "c" || key === " " || e.key === "AudioVolumeUp") {
        e.preventDefault();
        shortcutsRef.current.startCapture();
      } else if (key === "r" || e.key === "AudioVolumeDown") {
        shortcutsRef.current.resetShots();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Device labels are only available after camera permission is granted.
  const handleUserMedia = () => {
    setCameraError(false);
    setCameraReady(true);
    navigator.mediaDevices
      ?.enumerateDevices()
      .then((list) => setDevices(list.filter((d) => d.kind === "videoinput")));
  };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files ?? []).slice(
      0,
      shotCount - shots.length
    );
    e.target.value = "";
    const sources = await Promise.all(files.map(readFile));
    setShots((list) =>
      [...list, ...sources.map((src) => ({ src, filter }))].slice(0, shotCount)
    );
  };

  const goToEditor = () => navigate("/final", { state: { images: shots } });

  return (
    <>
      <Helmet>
        <title>Camcy Photo Booth | Free Online Photobooth App</title>
        <meta
          name="description"
          content="Create fun photo strips with Camcy's free online photobooth. Capture, customize, and share your moments instantly!"
        />
        <meta
          name="keywords"
          content="free photobooth, online camera app, photo strip maker, webcam effects, camcy photo booth"
        />
        <meta property="og:url" content="https://camcybooth.vercel.app/cheers" />
        <link rel="canonical" href="https://camcybooth.vercel.app/cheers" />
      </Helmet>

      <div className="relative min-h-screen bg-ink text-cream">
        <Snow />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <TopBar step={1} />

          <AnimatePresence>
            {cameraReady && fxStatus === "loading" && effect !== "none" && (
              <motion.div
                role="status"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-cream/15 bg-ink-2/95 py-2 pl-3 pr-4 text-sm shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur"
              >
                <Loader2 size={16} className="animate-spin text-booth" />
                <span>
                  Loading face effects
                  <span className="text-cream/50"> · you can already shoot</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {showMobileNote && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-cream/15 bg-ink-2 p-3 text-sm text-cream/80 lg:hidden">
              <p className="flex-1">
                Works on phones too, but a laptop webcam gives the best strips.
              </p>
              <button
                onClick={() => setShowMobileNote(false)}
                aria-label="Dismiss"
                className="text-cream/60 hover:text-cream"
              >
                <X size={16} />
              </button>
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
            {/* Camera */}
            <section>
              <div className="mb-5 flex flex-wrap items-end gap-x-8 gap-y-4">
                <div className="flex flex-col gap-2">
                  <Label>Timer</Label>
                  <Segmented
                    options={TIMER_OPTIONS}
                    value={timer}
                    onChange={setTimer}
                    disabled={isCounting}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Shots</Label>
                  <Segmented
                    options={COUNT_OPTIONS}
                    value={shotCount}
                    onChange={changeCount}
                    disabled={isCounting}
                  />
                </div>
                <div className="flex items-center gap-2 sm:ml-auto">
                  {devices.length > 1 && (
                    <select
                      value={deviceId}
                      onChange={(e) => setDeviceId(e.target.value)}
                      className="max-w-[180px] rounded-full border border-cream/15 bg-ink-2 px-3 py-2 text-sm"
                    >
                      <option value="">Default camera</option>
                      {devices.map((device, i) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label || `Camera ${i + 1}`}
                        </option>
                      ))}
                    </select>
                  )}
                  <Button
                    variant={mirrored ? "light" : "ghost"}
                    size="sm"
                    onClick={() => setMirrored((m) => !m)}
                    aria-pressed={mirrored}
                  >
                    <FlipHorizontal size={14} /> Mirror
                  </Button>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream/10 bg-ink-2">
                {cameraError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-cream/70">
                    <CameraOff size={32} />
                    <p className="font-display text-2xl text-cream">
                      No camera, no problem.
                    </p>
                    <p className="max-w-sm text-sm">
                      Allow camera access in your browser and reload, or upload
                      photos instead.
                    </p>
                  </div>
                ) : (
                  // The color filter covers the video and the effect layer,
                  // exactly like the baked photo will look.
                  <div
                    className="absolute inset-0"
                    style={{ filter: getFilterCss(filter) }}
                  >
                    <Webcam
                      ref={webcamRef}
                      audio={false}
                      videoConstraints={videoConstraints}
                      mirrored={mirrored}
                      onUserMedia={handleUserMedia}
                      onUserMediaError={() => setCameraError(true)}
                      className="h-full w-full object-cover"
                    />
                    <canvas
                      ref={overlayRef}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      style={{ transform: mirrored ? "scaleX(-1)" : undefined }}
                    />
                  </div>
                )}

                {!cameraReady && !cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink-2 p-6 text-center">
                    <Loader2 size={28} className="animate-spin text-booth" />
                    <p className="font-display text-2xl">Waking up the camera...</p>
                    <p className="max-w-xs text-sm text-cream/60">
                      If your browser asks, allow camera access.
                    </p>
                  </div>
                )}
                {fxStatus === "error" && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-booth/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-cream">
                    Face effects unavailable
                  </span>
                )}

                <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-cream/80">
                  {isFull
                    ? "All shots taken"
                    : `Shot ${shots.length + 1} of ${shotCount}`}
                </span>

                <AnimatePresence mode="wait">
                  {isCounting && countdown > 0 && (
                    <motion.span
                      key={countdown}
                      initial={{ scale: 1.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      className="absolute inset-0 flex items-center justify-center font-display text-[9rem] leading-none text-cream drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-[12rem]"
                    >
                      {countdown}
                    </motion.span>
                  )}
                </AnimatePresence>

                <div
                  className={`pointer-events-none absolute inset-0 bg-white transition-opacity ${
                    flash ? "opacity-90 duration-0" : "opacity-0 duration-300"
                  }`}
                />
              </div>

              <div className="mt-5">
                <Label>Effects</Label>
                <div className="mt-2 flex gap-2 overflow-x-auto pb-1 pr-10 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_85%,transparent)]">
                  {EFFECTS.map((fx) => (
                    <button
                      key={fx.id}
                      onClick={() => setEffect(fx.id)}
                      aria-pressed={effect === fx.id}
                      className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-sm transition-colors ${
                        effect === fx.id
                          ? "border-cream bg-cream text-ink"
                          : "border-cream/15 text-cream/70 hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          effect === fx.id ? "bg-ink/10" : "bg-cream/10"
                        }`}
                      >
                        {fx.icon ? (
                          <img src={FACE_ART[fx.icon].src} alt="" className="h-6 w-6 object-contain" />
                        ) : (
                          <X size={14} />
                        )}
                      </span>
                      {fx.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <Label>Color</Label>
                <div className="mt-2 flex gap-2 overflow-x-auto pb-1 pr-10 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_85%,transparent)]">
                  {FILTERS.map((f) => (
                    <button
                      key={f.name}
                      onClick={() => setFilter(f.name)}
                      aria-pressed={filter === f.name}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                        filter === f.name
                          ? "border-cream bg-cream text-ink"
                          : "border-cream/15 text-cream/70 hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isFull || isCounting}
                >
                  <Upload size={16} />
                  <span className="hidden sm:inline">Upload</span>
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUpload}
                  className="hidden"
                />

                {isFull ? (
                  <Button size="lg" onClick={goToEditor}>
                    Make my strip <ArrowRight size={18} />
                  </Button>
                ) : (
                  <button
                    onClick={startCapture}
                    disabled={isCounting || cameraError || !cameraReady}
                    aria-label="Take photo"
                    className="group h-20 w-20 rounded-full border-4 border-cream/80 p-1.5 transition-transform active:scale-95 disabled:opacity-50"
                  >
                    <span className="block h-full w-full rounded-full bg-booth transition-colors group-hover:bg-booth-dark" />
                  </button>
                )}

                <Button
                  variant="ghost"
                  onClick={resetShots}
                  disabled={shots.length === 0 || isCounting}
                >
                  <RotateCcw size={16} />
                  <span className="hidden sm:inline">Reset</span>
                </Button>
              </div>
              <p className="mt-4 hidden text-center font-mono text-[11px] uppercase tracking-[0.18em] text-cream/35 sm:block">
                Space or C to shoot · R to reset
              </p>
            </section>

            {/* Strip preview */}
            <aside className="self-start lg:sticky lg:top-6">
              <div className="mb-3 flex items-baseline justify-between">
                <Label>Your strip</Label>
                <span className="font-mono text-xs text-cream/60">
                  {shots.length}/{shotCount}
                </span>
              </div>
              <div className="mx-auto w-full max-w-[240px] rotate-[1.5deg] bg-cream p-3 pb-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                <div className="space-y-3">
                  {Array.from({ length: shotCount }, (_, i) => {
                    const shot = shots[i];
                    return (
                      <div
                        key={i}
                        className="group relative aspect-[4/3] overflow-hidden bg-ink"
                      >
                        {shot ? (
                          <>
                            <img
                              src={shot.src}
                              alt={`Shot ${i + 1}`}
                              className="h-full w-full object-cover"
                              style={{ filter: getFilterCss(shot.filter) }}
                            />
                            <button
                              onClick={() => removeShot(i)}
                              disabled={isCounting}
                              aria-label={`Remove shot ${i + 1}`}
                              className="absolute right-1.5 top-1.5 rounded-full bg-ink/80 p-1 text-cream opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <div className="flex h-full items-center justify-center font-mono text-xs text-cream/30">
                            {String(i + 1).padStart(2, "0")}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 flex items-center justify-center gap-2 font-display italic text-ink/60">
                  <img src="/camcy.svg" alt="" className="h-6 w-6" />
                  camcy booth
                </p>
              </div>
            </aside>
          </div>

          <Credit className="mt-16" />
        </div>
      </div>
    </>
  );
}
