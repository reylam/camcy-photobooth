import { useState } from "react";
import { Link } from "react-router-dom";
import Snowfall from "react-snowfall";
import { FiGithub } from "react-icons/fi";
import { Check, Copy, ExternalLink, X } from "lucide-react";
import { buttonClass } from "./buttonClass";
import {
  copyPageLink,
  isAndroid,
  isInAppBrowser,
  isIOS,
  openInRealBrowser,
} from "../utils/inAppBrowser";

export function Button({ variant, size, className = "", ...props }) {
  return <button {...props} className={buttonClass(variant, size, className)} />;
}

export function Label({ children, className = "" }) {
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50 ${className}`}
    >
      {children}
    </span>
  );
}

export function Segmented({ options, value, onChange, disabled }) {
  return (
    <div className="inline-flex rounded-full border border-cream/15 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={disabled}
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`rounded-full px-3 py-1.5 text-sm transition-colors disabled:cursor-not-allowed ${
            value === option.value
              ? "bg-cream text-ink"
              : "text-cream/60 hover:text-cream"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Logo({ className = "h-8 w-8" }) {
  return <img src="/camcy.svg" alt="" className={className} draggable={false} />;
}

export function Wordmark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-xl tracking-tight ${className}`}
    >
      <Logo className="h-8 w-8" />
      <span>
        <em>Camcy</em> Booth
      </span>
    </span>
  );
}

const STEPS = ["Shoot", "Finish"];

export function TopBar({ step }) {
  return (
    <header className="flex items-center justify-between py-5">
      <Link to="/" className="hover:text-white">
        <Wordmark />
      </Link>
      <ol className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={i + 1 === step ? "text-cream" : "text-cream/35"}
          >
            <span className={i + 1 === step ? "text-booth" : ""}>
              0{i + 1}
            </span>{" "}
            {label}
          </li>
        ))}
      </ol>
    </header>
  );
}

export function Credit({ className = "" }) {
  return (
    <footer
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/40 ${className}`}
    >
      <a
        href="https://github.com/reylam"
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="inline-flex items-center gap-1.5 hover:text-cream"
      >
        <FiGithub /> reylam
      </a>
      <span>RLS</span>
      <span>Christmas Edition</span>
    </footer>
  );
}

export function Snow() {
  return (
    <Snowfall
      color="#f2e8d5"
      snowflakeCount={70}
      radius={[0.5, 2.5]}
      speed={[0.5, 1.5]}
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        opacity: 0.45,
        zIndex: 0,
      }}
    />
  );
}

// Shown inside Instagram/TikTok/etc. browsers, where the camera and
// downloads often don't work, to get people into Safari or Chrome.
export function InAppBanner() {
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!isInAppBrowser || hidden) return null;

  const copy = async () => {
    if (await copyPageLink()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const browser = isIOS ? "Safari" : isAndroid ? "Chrome" : "your browser";

  return (
    <div
      role="region"
      aria-label="Open in browser"
      className="relative z-50 border-b border-ink/10 bg-cream text-ink"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 pr-12">
        <p className="min-w-0 flex-1 basis-60 text-sm leading-snug">
          <strong className="font-medium">Open Camcy in {browser}</strong>
          <span className="text-ink/70">
            {" "}
            so the camera and downloads work. Or tap{" "}
            <span aria-hidden="true">•••</span>
            <span className="sr-only">the menu</span> and choose{" "}
            <em>Open in external browser</em>.
          </span>
        </p>
        <div className="flex gap-2">
          {(isIOS || isAndroid) && (
            <button
              type="button"
              onClick={openInRealBrowser}
              className={buttonClass("primary", "sm")}
            >
              <ExternalLink size={14} /> Open in {browser}
            </button>
          )}
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink/5"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Dismiss"
        className="absolute right-2 top-2 rounded-full p-1.5 text-ink/60 hover:bg-ink/5 hover:text-ink"
      >
        <X size={16} />
      </button>
    </div>
  );
}
