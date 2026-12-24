import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight } from "lucide-react";
import { templates } from "../data/templates";
import { FILTERS } from "../utils/filters";
import { EFFECTS } from "../ar/effects";
import { Credit, Snow, Wordmark } from "../components/ui";
import { buttonClass } from "../components/buttonClass";

const TICKER = [
  "Capture the moment",
  "Moment rizz",
  "Say tung tung sahur!",
  "Christmas edition",
  "Event-ready fun",
  "Smile, snap & sigma",
];

const STEPS = [
  {
    n: "01",
    title: "Set up",
    body: "Pick a timer, two to four shots, a face effect like the Santa hat, and a color filter.",
  },
  {
    n: "02",
    title: "Pose",
    body: "The countdown runs, the shutter clicks. Don't like a frame? Remove it and shoot again.",
  },
  {
    n: "03",
    title: "Print",
    body: "Drop your shots into a frame, add stickers, text and the date, then download the strip.",
  },
];

const pct = (value, total) => `${(value / total) * 100}%`;

// A real template from the app with "unexposed" photo slots on top.
function SampleStrip({ templateId, captions, className, initial, animate }) {
  const template = templates.find((t) => t.id === templateId);
  if (!template) return null;
  const { width, height } = template.dimensions;

  return (
    <motion.figure
      initial={initial}
      animate={animate}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className={`absolute shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img
        src={template.image}
        alt=""
        className="absolute inset-0 h-full w-full"
        draggable={false}
      />
      {template.photoPositions.map((slot, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center bg-ink/90 px-1 text-center font-mono text-[8px] uppercase leading-snug tracking-[0.15em] text-cream/55 sm:text-[9px] sm:tracking-[0.2em]"
          style={{
            left: pct(slot.x, width),
            top: pct(slot.y, height),
            width: pct(slot.width, width),
            height: pct(slot.height, height),
          }}
        >
          {captions[i]}
        </div>
      ))}
    </motion.figure>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Camcy Photo Booth | Free Online Photobooth App</title>
        <meta
          name="description"
          content="Free simple photobooth online - Camcy Booth offers fun virtual photo experience with instant sharing. No downloads, no signups!"
        />
        <meta
          name="keywords"
          content="camcy photo booth, photo booth free, simple photobooth, online photobooth, virtual photo booth, webcam fun"
        />
        <meta property="og:title" content="Camcy Photo Booth | Free Online Photobooth" />
        <meta
          property="og:description"
          content="Create fun photos instantly with our free simple photobooth. Works right in your browser!"
        />
        <meta property="og:url" content="https://camcybooth.vercel.app" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://camcybooth.vercel.app" />
      </Helmet>

      <div className="relative min-h-screen overflow-hidden bg-ink text-cream">
        <Snow />

        <div className="relative z-10 flex min-h-screen flex-col">
          {/* Ticker */}
          <div className="overflow-hidden bg-booth" aria-hidden="true">
            <div className="flex w-max animate-marquee">
              {[...TICKER, ...TICKER].map((item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-6 whitespace-nowrap px-3 py-2 font-mono text-xs uppercase tracking-[0.2em]"
                >
                  {item}
                  <span className="text-cream/60">✦</span>
                </span>
              ))}
            </div>
          </div>

          <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
            <Wordmark />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
              Christmas Edition
            </span>
          </header>

          {/* Hero */}
          <main className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] flex-1 items-center gap-10 px-6 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-0">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/60">
                Booth is open · free · no sign-up
              </p>

              <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,6.5rem)] font-medium leading-[0.92] tracking-tight">
                Squeeze in.
                <br />
                Say <em className="text-booth">cheese.</em>
                <br />
                Keep the strip.
              </h1>

              <p className="mt-7 max-w-md text-lg leading-relaxed text-cream/70">
                Camcy Booth is a photobooth that lives in your browser. Let the
                countdown run, drop your shots into a frame and download the
                strip. Nothing to install, and your photos never leave your
                device.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/cheers" className={buttonClass("primary", "lg")}>
                  Start the booth <ArrowRight size={18} />
                </Link>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/45">
                  <span className="whitespace-nowrap">{EFFECTS.length - 1} face effects</span> ·{" "}
                  <span className="whitespace-nowrap">{templates.length} frames</span> ·{" "}
                  <span className="whitespace-nowrap">{FILTERS.length - 1} filters</span>
                </p>
              </div>
            </motion.div>

            {/* Sample strips */}
            <div className="relative mx-auto h-[520px] w-full max-w-[380px] sm:h-[620px]">
              <SampleStrip
                templateId="christmas_4"
                captions={["01", "02", "03", "04"]}
                className="left-1/2 top-10 w-[130px] sm:w-[160px]"
                initial={{ opacity: 0, y: 60, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: 7 }}
              />
              <SampleStrip
                templateId="christmas3"
                captions={["Smile", "Say cheese", "Tung tung sahur"]}
                className="left-1/2 top-0 -ml-[135px] w-[135px] sm:-ml-[170px] sm:w-[170px]"
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
              />
              {/* The logo, slapped on like a sticker */}
              <motion.img
                src="/camcy.svg"
                alt="Camcy Booth logo"
                draggable={false}
                initial={{ opacity: 0, scale: 1.6, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 260, damping: 16 }}
                className="absolute left-1/2 top-[52%] -ml-[175px] w-20 rounded-full bg-cream p-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8)] sm:-ml-[215px] sm:w-24"
              />
              <p className="absolute bottom-0 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-cream/35">
                fig. 1 — what you walk out with
              </p>
            </div>
          </main>

          {/* How it works */}
          <section className="mx-auto w-full max-w-6xl px-6 pb-10 pt-12">
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n} className="bg-ink p-6">
                  <span className="font-mono text-xs text-booth">{step.n}</span>
                  <h2 className="mt-2 font-display text-2xl">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/60">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <Credit className="mx-auto w-full max-w-6xl px-6 pb-24 sm:pb-8" />
        </div>
      </div>
    </>
  );
}
