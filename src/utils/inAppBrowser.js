// Links opened from Instagram (and other social apps) load inside the app's
// own browser, where the camera and downloads often don't work. On Android
// we can hand the page to Chrome; iOS has no reliable way, so the banner
// tells people how to open it in Safari.

const ua = typeof navigator === "undefined" ? "" : navigator.userAgent || "";

// Instagram, Facebook/Messenger, Threads, TikTok, LINE, Snapchat
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Barcelona|BytedanceWebview|musical_ly|TikTok|\bLine\/|Snapchat/i;

export const isInAppBrowser = IN_APP.test(ua);
export const isAndroid = /Android/i.test(ua);
export const isIOS =
  /iPhone|iPad|iPod/i.test(ua) ||
  // iPadOS reports itself as a Mac
  (/Macintosh/i.test(ua) && typeof navigator !== "undefined" && navigator.maxTouchPoints > 1);

// Added to the fallback URL so a failed hand-off doesn't redirect in a loop
const MARK = "inapp";
const TRIED_KEY = "camcy-left-inapp";

/** Current page URL without our loop-guard marker. */
export function pageUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete(MARK);
  return url.toString();
}

/** Android intent URL that opens the page in Chrome (or the fallback if Chrome is missing). */
function chromeIntentUrl() {
  const url = new URL(pageUrl());
  const fallback = new URL(url);
  fallback.searchParams.set(MARK, "1");
  return (
    `intent://${url.host}${url.pathname}${url.search}${url.hash}` +
    `#Intent;scheme=${url.protocol.replace(":", "")};package=com.android.chrome;` +
    `S.browser_fallback_url=${encodeURIComponent(fallback.toString())};end`
  );
}

/** Tries to open the page in the phone's real browser. Returns false if there's no way to. */
export function openInRealBrowser() {
  if (isAndroid) {
    window.location.href = chromeIntentUrl();
    return true;
  }
  if (isIOS) {
    // Opens Safari on recent iOS; some in-app browsers ignore it
    window.location.href = pageUrl().replace(/^http/, "x-safari-http");
    return true;
  }
  return false;
}

/**
 * Android in-app browsers: jump to Chrome right away, once per session, so
 * coming back to the app (or a missing Chrome) doesn't bounce again.
 */
export function leaveInAppBrowser() {
  if (!isInAppBrowser || !isAndroid) return;
  const url = new URL(window.location.href);
  if (url.searchParams.has(MARK)) return;
  try {
    if (sessionStorage.getItem(TRIED_KEY)) return;
    sessionStorage.setItem(TRIED_KEY, "1");
  } catch {
    // storage blocked: the URL marker still stops a loop
  }
  openInRealBrowser();
}

/** Copies the page link; falls back to a hidden textarea where the clipboard API is blocked. */
export async function copyPageLink() {
  const text = pageUrl();
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}
