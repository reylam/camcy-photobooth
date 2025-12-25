import { Route, Routes, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import Home from "./pages/Home";
import Cheer from "./pages/Cheer";
import FinalCapture from "./pages/FinalCapture";

// Import berbagai file musik
import christmas_0 from "./assets/christmas_0.mp3";
import christmas_1 from "./assets/christmas_1.mp3";
import christmas_2 from "./assets/christmas_2.mp3";

export default function App() {
  const location = useLocation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [userInteracted, setUserInteracted] = useState(false);
  const audioRef = useRef(null);

  // Tentukan musik berdasarkan route
  const getMusicForRoute = () => {
    switch (location.pathname) {
      case "/":
        return christmas_0;
      case "/cheers":
        return christmas_1;
      case "/final":
        return christmas_2;
      default:
        return christmas_0;
    }
  };

  // Fungsi untuk memulai musik dengan cara yang aman
  const startMusic = () => {
    if (audioRef.current && !isPlaying) {
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setUserInteracted(true);
          })
          .catch((error) => {
            console.log("Autoplay prevented:", error);
            // Tampilkan notifikasi untuk interaksi pengguna
            if (!userInteracted) {
              console.log("User needs to interact first");
            }
          });
      }
    }
  };

  // Setelah komponen pertama kali mount, coba autoplay dengan delay
  useEffect(() => {
    // Delay sedikit untuk memastikan audio siap
    const timer = setTimeout(() => {
      startMusic();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Ganti musik saat route berubah
  useEffect(() => {
    if (audioRef.current) {
      const currentTime = audioRef.current.currentTime;
      const wasPlaying = !audioRef.current.paused;

      audioRef.current.src = getMusicForRoute();
      audioRef.current.volume = volume;
      audioRef.current.load(); // Load source baru

      if (wasPlaying) {
        // Coba play otomatis saat ganti route
        setTimeout(() => {
          audioRef.current.play().catch((error) => {
            console.error("Error playing audio on route change:", error);
          });
        }, 100);
      }
    }
  }, [location.pathname, volume]);

  // Handle play/pause
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            setUserInteracted(true); // Tandai bahwa user sudah berinteraksi
          })
          .catch((error) => {
            console.error("Error playing audio:", error);
            // Jika gagal karena policy, minta interaksi user
            if (error.name === "NotAllowedError") {
              console.log("Please click the play button to start music");
            }
          });
      }
    }
  };

  // Handle volume mute/unmute
  const toggleMute = () => {
    if (audioRef.current) {
      if (volume === 0) {
        setVolume(0.5);
      } else {
        setVolume(0);
      }
    }
  };

  // Handle selesai memutar (loop)
  const handleEnded = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error) => {
        console.error("Error playing audio:", error);
      });
    }
  };

  // Tambahkan event listener untuk interaksi pertama user
  useEffect(() => {
    const handleFirstInteraction = () => {
      setUserInteracted(true);
      if (!isPlaying && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(console.error);
      }
    };

    // Tambahkan event listeners untuk berbagai jenis interaksi
    const events = ["click", "touchstart", "keydown"];
    events.forEach((event) => {
      document.addEventListener(event, handleFirstInteraction, { once: true });
    });

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleFirstInteraction);
      });
    };
  }, [isPlaying]);

  return (
    <>
      {/* Audio element */}
      <audio
        ref={audioRef}
        src={getMusicForRoute()}
        loop
        onEnded={handleEnded}
        preload="auto"
      />

      {/* Music Controls */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        {/* Volume Slider */}
        <div className="flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-full px-3 py-2">
          <button
            onClick={toggleMute}
            className="text-white hover:text-blue-300 transition-colors"
            title={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-blue-800 cursor-pointer"
          />
          <span className="text-white text-xs w-8">
            {Math.round(volume * 100)}%
          </span>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-all transform hover:scale-105 ${
            isPlaying
              ? "bg-gradient-to-r from-blue-500 to-blue-400"
              : "bg-gradient-to-r from-gray-600 to-gray-800"
          }`}
          title={isPlaying ? "Pause Music" : "Play Music"}
        >
          <Music size={20} className="text-white" />
          <span className="text-white font-semibold text-sm">
            {isPlaying ? "Playing" : "Play Music"}
          </span>
        </button>

        {/* Autoplay Indicator (opsional) */}
        {!userInteracted && (
          <div className="text-xs text-white bg-blue-600/70 px-2 py-1 rounded-full animate-pulse">
            Click anywhere to enable audio
          </div>
        )}
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cheers" element={<Cheer />} />
        <Route path="/final" element={<FinalCapture />} />
      </Routes>
    </>
  );
}
