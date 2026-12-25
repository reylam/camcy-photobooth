import { Route, Routes, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { Music, Pause, Volume2, VolumeX } from "lucide-react";
import Home from "./pages/Home";
import { InAppBanner } from "./components/ui";

function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink text-cream"
    >
      <img src="/camcy.svg" alt="" className="h-14 w-14 animate-pulse" />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
        Setting up the booth...
      </p>
    </div>
  );
}

// Camera and editor pages are heavier (webcam, Konva), so load them on demand
const Cheer = lazy(() => import("./pages/Cheer"));
const FinalCapture = lazy(() => import("./pages/FinalCapture"));

import christmas_0 from "./assets/christmas_0.mp3";
import christmas_1 from "./assets/christmas_1.mp3";
import christmas_2 from "./assets/christmas_2.mp3";

// Background music per page
const TRACKS = {
  "/": christmas_0,
  "/cheers": christmas_1,
  "/final": christmas_2,
};

export default function App() {
  const { pathname } = useLocation();
  const track = TRACKS[pathname] ?? christmas_0;

  const audioRef = useRef(null);
  const wantsMusicRef = useRef(true); // false once the user pauses
  const lastVolumeRef = useRef(0.5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const channelRef = useRef(null);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setNeedsInteraction(false);
        channelRef.current?.postMessage("playing"); // hush other open tabs
      })
      .catch((error) => {
        if (error.name === "AbortError") return; // track changed mid-load
        setIsPlaying(false);
        if (error.name === "NotAllowedError") setNeedsInteraction(true);
      });
  }, []);

  // With the booth open in two tabs both would play and the music sounds
  // doubled. Whichever tab starts playing last keeps the music.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel("camcy-music");
    channel.onmessage = (event) => {
      if (event.data !== "playing") return;
      wantsMusicRef.current = false;
      audioRef.current?.pause();
      setIsPlaying(false);
      setNeedsInteraction(false);
    };
    channelRef.current = channel;
    return () => {
      channelRef.current = null;
      channel.close();
    };
  }, []);

  // Switch track on route change, keep playing if music was on
  useEffect(() => {
    const audio = audioRef.current;
    audio.src = track;
    if (wantsMusicRef.current) play();
  }, [track, play]);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  // Browsers block autoplay until the user interacts with the page
  useEffect(() => {
    if (!needsInteraction) return;
    const events = ["pointerdown", "keydown", "touchstart"];
    const unlock = () => {
      if (wantsMusicRef.current) play();
    };
    events.forEach((e) => document.addEventListener(e, unlock));
    return () => events.forEach((e) => document.removeEventListener(e, unlock));
  }, [needsInteraction, play]);

  const togglePlay = () => {
    if (isPlaying) {
      wantsMusicRef.current = false;
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      wantsMusicRef.current = true;
      play();
    }
  };

  const toggleMute = () => {
    if (volume === 0) {
      setVolume(lastVolumeRef.current || 0.5);
    } else {
      lastVolumeRef.current = volume;
      setVolume(0);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" />
      <InAppBanner />

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        {needsInteraction && wantsMusicRef.current && (
          <p className="rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-cream/70 backdrop-blur">
            Tap anywhere for music
          </p>
        )}
        <div className="flex items-center gap-1 rounded-full border border-cream/15 bg-ink/85 p-1 text-cream shadow-lg backdrop-blur">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              isPlaying ? "bg-cream text-ink" : "hover:bg-cream/10"
            }`}
          >
            {isPlaying ? <Pause size={14} /> : <Music size={14} />}
            <span className="hidden sm:inline">
              {isPlaying ? "Pause" : "Music"}
            </span>
          </button>
          <button
            onClick={toggleMute}
            aria-label={volume === 0 ? "Unmute" : "Mute"}
            className="hidden rounded-full p-1.5 text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream sm:block"
          >
            {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
            className="mr-2 hidden w-20 cursor-pointer accent-cream sm:block"
          />
        </div>
      </div>

      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cheers" element={<Cheer />} />
          <Route path="/final" element={<FinalCapture />} />
        </Routes>
      </Suspense>
    </>
  );
}
