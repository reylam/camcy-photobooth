// Die-cut sticker artwork for the strip editor. Every sticker is drawn in a
// 200×200 box; `diecut` adds the white border and shadow.
import { SANTA_HAT_BODY, PIXEL_SHADES_BODY } from "./faceArt";
import { diecut, svgUrl, starPoints, sparklePath, HOLLY_LEAF } from "./svg";
// Illustrated stickers made in Canva (already die-cut, transparent PNG)
import polarBear from "../assets/stickers/polar_bear.png";
import penguin from "../assets/stickers/penguin.png";
import wreath from "../assets/stickers/wreath.png";
import gingerbreadHouse from "../assets/stickers/gingerbread_house.png";
import sleigh from "../assets/stickers/sleigh.png";
import cocoaMug from "../assets/stickers/cocoa.png";

const GOLD = `<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#d99a1e"/></linearGradient>`;

const bell = `<path d="M0 -42 C-27 -42 -31 -12 -33 16 L-42 30 H42 L33 16 C31 -12 27 -42 0 -42 Z" fill="url(#gold)" stroke="#b37a12" stroke-width="4"/>
<circle cx="0" cy="37" r="9" fill="#b37a12"/><path d="M-14 -24 Q-18 -6 -19 10" stroke="#fff6d0" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/>`;

const ART = {
  "santa-hat": `<g transform="translate(14 46) scale(0.54)">${SANTA_HAT_BODY}</g>`,

  "candy-cane": `<g transform="rotate(-16 100 100)">
    <path d="M78 176 V80 A34 34 0 0 1 146 80 V98" fill="none" stroke="#a5161c" stroke-width="32" stroke-linecap="round"/>
    <path d="M78 176 V80 A34 34 0 0 1 146 80 V98" fill="none" stroke="#ffffff" stroke-width="25" stroke-linecap="round"/>
    <path d="M78 176 V80 A34 34 0 0 1 146 80 V98" fill="none" stroke="#e0313a" stroke-width="25" stroke-dasharray="13 13"/>
    <path d="M70 150 V84" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
  </g>`,

  gift: `<rect x="34" y="84" width="132" height="92" rx="8" fill="#d43a32"/>
    <rect x="26" y="66" width="148" height="30" rx="7" fill="#ea5149"/>
    <rect x="88" y="66" width="24" height="110" fill="#2f8f52"/>
    <g fill="#ffffff" opacity="0.35"><circle cx="54" cy="116" r="5"/><circle cx="68" cy="150" r="5"/><circle cx="136" cy="112" r="5"/><circle cx="148" cy="150" r="5"/></g>
    <path d="M100 66 C70 28 42 44 58 62 C66 72 88 70 100 66 Z" fill="#3cb06a"/>
    <path d="M100 66 C130 28 158 44 142 62 C134 72 112 70 100 66 Z" fill="#3cb06a"/>
    <circle cx="100" cy="66" r="11" fill="#2f8f52"/>`,

  ornament: `<defs><radialGradient id="o" cx="0.35" cy="0.35" r="0.75"><stop offset="0" stop-color="#7cc0ff"/><stop offset="1" stop-color="#1d4fa8"/></radialGradient>${GOLD}</defs>
    <path d="M100 32 C88 12 112 12 100 32" stroke="#b37a12" stroke-width="5" fill="none"/>
    <rect x="84" y="30" width="32" height="22" rx="4" fill="url(#gold)" stroke="#b37a12" stroke-width="3"/>
    <circle cx="100" cy="114" r="62" fill="url(#o)"/>
    <path d="M42 104 L61 92 L80 104 L100 92 L120 104 L139 92 L158 104" stroke="#f2e8d5" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <path d="M42 128 L61 140 L80 128 L100 140 L120 128 L139 140 L158 128" stroke="#f2c14e" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <ellipse cx="74" cy="82" rx="17" ry="9" fill="#ffffff" opacity="0.55" transform="rotate(-35 74 82)"/>`,

  gingerbread: `<circle cx="100" cy="50" r="30" fill="#b8723d"/>
    <path d="M70 86 H130 L166 102 C178 108 172 126 160 122 L132 112 L134 148 L152 176 C158 190 142 196 136 186 L100 156 L64 186 C58 196 42 190 48 176 L66 148 L68 112 L40 122 C28 126 22 108 34 102 Z" fill="#b8723d"/>
    <g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round">
      <path d="M38 112 q5 -6 10 0 t10 0"/><path d="M142 112 q5 -6 10 0 t10 0"/>
      <path d="M52 178 q5 -6 10 0"/><path d="M138 178 q5 -6 10 0"/>
      <path d="M86 60 Q100 72 114 60"/>
    </g>
    <circle cx="89" cy="45" r="5" fill="#3a2416"/><circle cx="111" cy="45" r="5" fill="#3a2416"/>
    <circle cx="100" cy="104" r="7" fill="#e0313a"/><circle cx="100" cy="128" r="7" fill="#2f8f52"/>`,

  snowman: `<circle cx="100" cy="140" r="44" fill="#ffffff" stroke="#c9d5e2" stroke-width="4"/>
    <circle cx="100" cy="80" r="32" fill="#ffffff" stroke="#c9d5e2" stroke-width="4"/>
    <rect x="74" y="20" width="52" height="32" rx="4" fill="#2b2b33"/>
    <rect x="74" y="40" width="52" height="8" fill="#c8322f"/>
    <rect x="60" y="48" width="80" height="10" rx="5" fill="#2b2b33"/>
    <circle cx="89" cy="76" r="4.5" fill="#222"/><circle cx="111" cy="76" r="4.5" fill="#222"/>
    <path d="M100 84 L130 90 L100 95 Z" fill="#f08a24"/>
    <path d="M68 106 C88 116 112 116 132 106 L132 118 C112 128 88 128 68 118 Z" fill="#c8322f"/>
    <path d="M118 118 L124 148 L110 148 L106 120 Z" fill="#a5161c"/>
    <circle cx="100" cy="136" r="5" fill="#333"/><circle cx="100" cy="154" r="5" fill="#333"/>`,

  reindeer: `<g fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round">
      <path d="M78 64 C70 44 56 30 42 22"/><path d="M64 44 L44 48"/><path d="M58 36 L60 18"/>
      <path d="M122 64 C130 44 144 30 158 22"/><path d="M136 44 L156 48"/><path d="M142 36 L140 18"/>
    </g>
    <ellipse cx="58" cy="84" rx="18" ry="10" fill="#8a5a34" transform="rotate(25 58 84)"/>
    <ellipse cx="142" cy="84" rx="18" ry="10" fill="#8a5a34" transform="rotate(-25 142 84)"/>
    <path d="M62 82 C62 52 138 52 138 82 C138 122 124 162 100 168 C76 162 62 122 62 82 Z" fill="#a86b3c"/>
    <ellipse cx="100" cy="140" rx="28" ry="22" fill="#e2b48a"/>
    <circle cx="84" cy="98" r="6" fill="#2a1a10"/><circle cx="116" cy="98" r="6" fill="#2a1a10"/>
    <circle cx="86" cy="96" r="2" fill="#fff"/><circle cx="118" cy="96" r="2" fill="#fff"/>
    <defs><radialGradient id="n" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#ff7a6e"/><stop offset="1" stop-color="#c0111a"/></radialGradient></defs>
    <circle cx="100" cy="128" r="14" fill="url(#n)"/><circle cx="95" cy="123" r="4" fill="#fff" opacity="0.7"/>`,

  holly: `<g transform="translate(100 104) rotate(-150)"><path d="${HOLLY_LEAF}" fill="#1f6b3a" transform="scale(1.25)"/><path d="M6 0 H76" stroke="#3a9a5e" stroke-width="4"/></g>
    <g transform="translate(100 104) rotate(-30)"><path d="${HOLLY_LEAF}" fill="#2a8048" transform="scale(1.25)"/><path d="M6 0 H76" stroke="#4fb070" stroke-width="4"/></g>
    <circle cx="88" cy="108" r="15" fill="#d1232b"/><circle cx="112" cy="110" r="15" fill="#e0313a"/><circle cx="100" cy="90" r="15" fill="#c21d25"/>
    <circle cx="95" cy="85" r="4" fill="#fff" opacity="0.7"/><circle cx="83" cy="103" r="4" fill="#fff" opacity="0.7"/>`,

  star: `<polygon points="${starPoints(100, 106, 84, 38)}" fill="#f7c948" stroke="#e0a526" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="86" cy="104" r="6" fill="#3a2a10"/><circle cx="114" cy="104" r="6" fill="#3a2a10"/>
    <circle cx="88" cy="102" r="2" fill="#fff"/><circle cx="116" cy="102" r="2" fill="#fff"/>
    <ellipse cx="74" cy="118" rx="8" ry="5" fill="#ff8fab"/><ellipse cx="126" cy="118" rx="8" ry="5" fill="#ff8fab"/>
    <path d="M92 118 Q100 127 108 118" stroke="#3a2a10" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  bells: `<defs>${GOLD}</defs>
    <g transform="translate(74 116) rotate(-18)">${bell}</g>
    <g transform="translate(126 116) rotate(18)">${bell}</g>
    <path d="M100 66 C78 40 56 52 68 70 C76 80 92 74 100 66 Z" fill="#d43a32"/>
    <path d="M100 66 C122 40 144 52 132 70 C124 80 108 74 100 66 Z" fill="#d43a32"/>
    <circle cx="100" cy="66" r="10" fill="#a5161c"/>`,

  stocking: `<path d="M68 52 H132 V118 C132 150 122 176 88 178 C58 180 36 162 40 142 C44 124 64 120 70 120 Z" fill="#d43a32"/>
    <path d="M68 84 H132" stroke="#2f8f52" stroke-width="9"/><path d="M68 102 H132" stroke="#f2e8d5" stroke-width="6"/>
    <path d="M40 142 C44 124 64 120 70 120 L74 150 C60 152 48 160 44 168 C40 160 39 150 40 142 Z" fill="#f2e8d5"/>
    <rect x="58" y="26" width="84" height="34" rx="12" fill="#ffffff" stroke="#dfe6ee" stroke-width="3"/>`,

  tree: `<rect x="90" y="156" width="20" height="24" rx="3" fill="#7b4f2c"/>
    <path d="M100 34 L146 92 H122 L158 138 H130 L170 166 H30 L70 138 H42 L78 92 H54 Z" fill="#2f8f52"/>
    <path d="M66 120 Q100 132 134 112" stroke="#f2e8d5" stroke-width="4" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
    <g><circle cx="88" cy="88" r="7" fill="#e0313a"/><circle cx="116" cy="104" r="7" fill="#f2c14e"/><circle cx="76" cy="140" r="7" fill="#4d8ef0"/><circle cx="124" cy="150" r="7" fill="#e0313a"/><circle cx="100" cy="128" r="7" fill="#f2c14e"/></g>
    <polygon points="${starPoints(100, 30, 20, 9)}" fill="#f7c948" stroke="#e0a526" stroke-width="3" stroke-linejoin="round"/>`,

  cocoa: `<g fill="none" stroke="#cdd8e4" stroke-width="7" stroke-linecap="round">
      <path d="M74 58 q-9 -10 0 -20 t0 -20"/><path d="M98 58 q-9 -10 0 -20 t0 -20"/><path d="M122 58 q-9 -10 0 -20 t0 -20"/>
    </g>
    <path d="M140 98 C172 98 172 144 140 144" stroke="#c8322f" stroke-width="13" fill="none"/>
    <path d="M46 80 H142 V150 C142 166 130 178 114 178 H74 C58 178 46 166 46 150 Z" fill="#c8322f"/>
    <ellipse cx="94" cy="80" rx="48" ry="11" fill="#6b3a1e"/>
    <rect x="66" y="66" width="22" height="18" rx="5" fill="#ffffff" transform="rotate(-14 77 75)"/>
    <rect x="98" y="64" width="22" height="18" rx="5" fill="#fff5f5" transform="rotate(12 109 73)"/>
    <g fill="#f2e8d5"><path d="${sparklePath(76, 128, 10)}"/><path d="${sparklePath(112, 150, 8)}"/><path d="${sparklePath(118, 112, 6)}"/></g>`,

  snowflake: `<g stroke="#4f9ee8" stroke-width="12" stroke-linecap="round" fill="none">${[0, 60, 120, 180, 240, 300]
    .map(
      (r) =>
        `<g transform="rotate(${r} 100 100)"><path d="M100 100 V26 M100 54 L82 38 M100 54 L118 38 M100 78 L87 66 M100 78 L113 66"/></g>`
    )
    .join("")}</g><circle cx="100" cy="100" r="12" fill="#9fd3ff"/>`,

  "ho-ho-ho": `<path d="M28 58 C28 38 42 28 62 28 H148 C168 28 176 40 176 58 V118 C176 138 164 148 144 148 H96 L60 176 L68 148 H62 C42 148 28 136 28 118 Z" fill="#ffffff" stroke="#c8322f" stroke-width="6" stroke-linejoin="round"/>
    <text x="102" y="84" text-anchor="middle" font-family="'Arial Black', 'Helvetica Neue', Arial, sans-serif" font-weight="900" font-size="36" fill="#c8322f">HO HO</text>
    <text x="102" y="128" text-anchor="middle" font-family="'Arial Black', 'Helvetica Neue', Arial, sans-serif" font-weight="900" font-size="36" fill="#2f8f52">HO!</text>`,

  "merry-xmas": `<path d="M12 98 H46 V146 H12 L26 122 Z" fill="#8f1b1b"/>
    <path d="M188 98 H154 V146 H188 L174 122 Z" fill="#8f1b1b"/>
    <path d="M30 82 Q100 62 170 82 V132 Q100 112 30 132 Z" fill="#c8322f"/>
    <text x="100" y="112" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="25" fill="#f2e8d5">Merry Xmas</text>
    <g fill="#f7c948"><path d="${sparklePath(48, 52, 12)}"/><path d="${sparklePath(152, 50, 9)}"/><path d="${sparklePath(100, 40, 7)}"/></g>`,

  "tung-tung": `<path d="M24 60 C24 40 38 30 58 30 H146 C166 30 178 42 178 62 V114 C178 134 166 144 146 144 H130 L148 174 L104 144 H58 C38 144 24 132 24 114 Z" fill="#f7c948" stroke="#15110e" stroke-width="6" stroke-linejoin="round"/>
    <text x="101" y="80" text-anchor="middle" font-family="'Arial Black', Impact, sans-serif" font-weight="900" font-size="21" fill="#15110e">TUNG TUNG</text>
    <text x="101" y="120" text-anchor="middle" font-family="'Arial Black', Impact, sans-serif" font-weight="900" font-size="30" fill="#c8322f">SAHUR!</text>`,

  sigma: `<g transform="translate(22 62) scale(6)">${PIXEL_SHADES_BODY}</g>
    <text x="100" y="150" text-anchor="middle" font-family="'Courier New', monospace" font-weight="700" font-size="30" letter-spacing="6" fill="#15110e">SIGMA</text>`,
};

export const STICKERS = [
  { id: "santa-hat", label: "Santa hat" },
  { id: "candy-cane", label: "Candy cane" },
  { id: "gift", label: "Gift" },
  { id: "ornament", label: "Ornament" },
  { id: "gingerbread", label: "Gingerbread" },
  { id: "snowman", label: "Snowman" },
  { id: "reindeer", label: "Reindeer" },
  { id: "holly", label: "Holly" },
  { id: "star", label: "Star" },
  { id: "bells", label: "Bells" },
  { id: "stocking", label: "Stocking" },
  { id: "tree", label: "Tree" },
  { id: "cocoa", label: "Cocoa" },
  { id: "snowflake", label: "Snowflake" },
  { id: "ho-ho-ho", label: "Ho ho ho" },
  { id: "merry-xmas", label: "Merry Xmas" },
  { id: "tung-tung", label: "Tung tung sahur" },
  { id: "sigma", label: "Sigma" },
].map((s) => ({ ...s, src: svgUrl(diecut(ART[s.id])) })).concat([
  { id: "polar-bear", label: "Polar bear", src: polarBear },
  { id: "penguin", label: "Penguin", src: penguin },
  { id: "wreath", label: "Wreath", src: wreath },
  { id: "gingerbread-house", label: "Gingerbread house", src: gingerbreadHouse },
  { id: "sleigh", label: "Sleigh", src: sleigh },
  { id: "cocoa-mug", label: "Cocoa mug", src: cocoaMug },
]);

// The Camcy logo as a die-cut sticker (built at runtime from /camcy.svg)
export const LOGO_STICKER_ID = "camcy";
export async function loadLogoStickerSrc() {
  const logo = await (await fetch("/camcy.svg")).text();
  return svgUrl(
    diecut(`<image href="${svgUrl(logo)}" x="16" y="16" width="168" height="168"/>`)
  );
}
