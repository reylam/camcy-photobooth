# Camcy Booth

A free photobooth that runs in the browser: shoot 2–4 photos with a countdown, wear a live face effect (Santa hat, antlers, puppy…), pick a color filter, drop them into a frame, add stickers/text/date and download the strip. Everything happens on the device — photos are never uploaded.

Live: https://camcybooth.vercel.app

## Pages

| Route     | File                         | What it does                                              |
| --------- | ---------------------------- | --------------------------------------------------------- |
| `/`       | `src/pages/Home.jsx`         | Landing page                                              |
| `/cheers` | `src/pages/Cheer.jsx`        | Camera: timer, face effects, filters, upload, shortcuts   |
| `/final`  | `src/pages/FinalCapture.jsx` | Strip editor (Konva): custom layout or template, drag a photo onto another to swap them, export |

Other pieces:

- `src/data/templates.js` – frame templates (image, photo slots, optional stickers/text). The classic PNG frames get `slotHint: true`: their artwork has no visible photo slots, so the frame picker draws numbered dashed boxes where the photos go (other frames just get the photo numbers)
- `src/data/canvaTemplates.js` – 119 frames designed in Canva and exported as PNG (`src/assets/canva/`, file name `<theme>_<photos>.png`; horizontal ones end in `_h2/_h3/_h4`): vertical 1080×1920 and horizontal 1920×1080. 83 are Christmas edition (`christmas: true`), the rest are everyday themes (minimalist, cute, vintage, elegant, fun and seasonal). The file is generated from the Canva layout data, so slot rectangles and the date position match the artwork exactly. Layout rules: the title is centred at the top; the date stamp is centred in the middle band (between photos 1–2 for 2 photos, 2–3 for 3 and 4 photos, under the row for horizontal frames); the small logo + "camcy booth" wordmark is centred at the bottom; 4-photo vertical strips are one column (never a 2×2 grid). A third of the newer themes' frames (11 per photo count) use a different photo arrangement: zigzag (photos alternate left/right), bleed (photos run off the page edge) or mixed sizes (one big photo, smaller ones staggered); these rows pass their own mat size as the last argument of `v()`, since `slotPad` is otherwise looked up from the slot size. Every frame has 4 optional frame stickers (`assets`, toggled under "Frame stickers"): Christmas themes use the ids in `src/art/stickers.js`, the other themes use `src/art/frameStickers.js`
- `src/data/hdTemplates.js` – 1920×1080 frames (3 themes × 2/3/4 photos in one row), drawn as SVG in code; editable title centred at the top, date centred under the photos, logo below it
- `src/utils/photoStyles.js` – the "Photo style" picker in the editor (Original, Polaroid, Scrapbook, Arch, Stitched), for templates and the custom strip. Canva frames have their photo mats baked into the PNG, so each style draws its own card over the mat (`slotPad` on the template = baked mat size per side) before placing the photo; frames with only a line around the photo get a paper card. Some Canva themes open with their own style (`THEME_STYLES` in `canvaTemplates.js`, stored as `photoStyle` on the template); the rest start as Original
- `src/utils/storyImage.js` – Instagram Story share: puts the finished strip on a 1080×1920 Canva story background (`story_midnight.png` / `story_cream.png`). Phones get the share sheet (Instagram → Story); elsewhere the image is saved and Instagram is opened
- `src/ar/` – face tracking (MediaPipe Face Landmarker), the live face effects drawn on a canvas over the camera, and the camera backgrounds (`backgrounds.js`, `useBackground.js`)
- `src/art/` – SVG art drawn in code: face-effect art (`faceArt.js`), die-cut stickers (`stickers.js`) and the frame stickers for the non-Christmas Canva frames (`frameStickers.js`). `stickers.js` also lists illustrated stickers made in Canva (`src/assets/stickers/`, transparent 512px PNGs)
- `src/utils/filters.js` – photo filters, shared by the live preview and the exported strip
- `src/utils/inAppBrowser.js` – links opened from Instagram, TikTok, Facebook, Threads etc. load in the app's own browser, where the camera and downloads often fail. On Android the page jumps to Chrome straight away (`intent://`, called from `main.jsx`; once per session, and the fallback URL gets `?inapp=1` so it can't loop). iOS can't be forced, so `InAppBanner` (in `ui.jsx`, shown on every page) has "Open in Safari" (`x-safari-https://`, works on recent iOS), "Copy link" and the ••• → "Open in external browser" hint
- `src/components/ui.jsx` – shared UI (buttons, labels, header, footer, snow, in-app browser banner)
- `src/App.jsx` – routes and per-page background music

## Adding a template

Add an entry to `templates` in `src/data/templates.js`:

```js
{
  id: "my-frame",
  name: "My Frame",
  image: myFrame,                     // imported PNG
  photoCount: 3,                      // shown only when the user took 3 photos
  dimensions: { width: 292, height: 876 },
  photoPositions: [                   // in template pixels; photos are cropped to fill
    { x: 20, y: 90, width: 253, height: 177 },
    // ...
  ],
  assets: [                           // optional stickers the user can toggle
    { id: "star", image: star, preview: star, x: 10, y: 10, width: 50, height: 50 },
  ],
  christmas: true,                    // optional: red card + ✦ in the frame picker
}
```

Christmas edition frames (`isChristmas` in `templates.js`: `christmas: true`, or an id starting with `christmas`) get a red card in the frame picker.

## Face effects

Face tracking uses [`@mediapipe/tasks-vision`](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker) and runs fully on the device.

- The model is served from `public/models/face_landmarker.task`.
- The WASM runtime is loaded from jsDelivr, pinned to the installed version (`WASM_URL` in `src/ar/faceTracker.js`). Update the URL when upgrading the package.
- Effects can be combined, one per spot on the face. Each effect lists its `slots` (`head`, `eyes`, `nose`, `mouth`, `cheeks`, `snow`, `lights`); picking one swaps out any active effect that shares a slot (`toggleEffect`). They are drawn from the face outwards, so hats sit on top.
- Everyone in the shot gets the effects: the landmarker tracks up to 6 faces (`numFaces` in `faceTracker.js`), and each face keeps its own smoothing state, matched frame to frame by the nearest nose (`useFaceEffects.js`).
- The effects are drawn on a canvas on top of the video and merged into the photo at capture time. Uploaded photos do not get face effects.

To add an effect, add an entry to `EFFECTS` in `src/ar/effects.js`. Give it `slots`. Its `draw(ctx, { faces, width, height, time, state })` gets one `faceFrame` per face (face width, angle, key points and an `at(anchor, side, up)` helper measured in face widths).

## Camera backgrounds

On `/cheers` the background behind the person can be blurred or replaced (a few Christmas scenes painted in code, or a photo the user uploads).

- The person is cut out with MediaPipe's selfie segmenter (`public/models/selfie_segmenter.tflite`, loaded only when a background is picked) and the result is painted on a canvas between the video and the face effects. The photo is taken from that canvas, so the background is part of the shot.
- The blur shrinks and stretches the frame instead of using `ctx.filter`, which Safari does not support.
- To add a scene, add a painter to `SCENES` and an entry to `BACKGROUNDS` in `src/ar/backgrounds.js`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

Built with React 19, Vite, Tailwind CSS v4, Konva and Framer Motion. Deployed on Vercel (`vercel.json` rewrites the client routes).
