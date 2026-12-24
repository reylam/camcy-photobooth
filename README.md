# Camcy Booth

A free photobooth that runs in the browser: shoot 2–4 photos with a countdown, wear a live face effect (Santa hat, antlers, puppy…), pick a color filter, drop them into a frame, add stickers/text/date and download the strip. Everything happens on the device — photos are never uploaded.

Live: https://camcybooth.vercel.app

## Pages

| Route     | File                         | What it does                                              |
| --------- | ---------------------------- | --------------------------------------------------------- |
| `/`       | `src/pages/Home.jsx`         | Landing page                                              |
| `/cheers` | `src/pages/Cheer.jsx`        | Camera: timer, face effects, filters, upload, shortcuts   |
| `/final`  | `src/pages/FinalCapture.jsx` | Strip editor (Konva): custom layout or template, export   |

Other pieces:

- `src/data/templates.js` – frame templates (image, photo slots, optional stickers/text)
- `src/data/canvaTemplates.js` – frames designed in Canva and exported as PNG (`src/assets/canva/`): vertical 1080×1920 and horizontal 1920×1080. In the editor, vertical and horizontal frames are listed separately (vertical first)
- `src/data/hdTemplates.js` – 1920×1080 frames (3 themes × 2/3/4 photos), drawn as SVG in code
- `src/ar/` – face tracking (MediaPipe Face Landmarker) and the live face effects drawn on a canvas over the camera
- `src/art/` – SVG art drawn in code: face-effect art (`faceArt.js`) and die-cut stickers (`stickers.js`)
- `src/utils/filters.js` – photo filters, shared by the live preview and the exported strip
- `src/components/ui.jsx` – shared UI (buttons, labels, header, footer, snow)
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
}
```

## Face effects

Face tracking uses [`@mediapipe/tasks-vision`](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker) and runs fully on the device.

- The model is served from `public/models/face_landmarker.task`.
- The WASM runtime is loaded from jsDelivr, pinned to the installed version (`WASM_URL` in `src/ar/faceTracker.js`). Update the URL when upgrading the package.
- The effect is drawn on a canvas on top of the video and merged into the photo at capture time. Uploaded photos do not get face effects.

To add an effect, add an entry to `EFFECTS` in `src/ar/effects.js`. Its `draw(ctx, { faces, width, height, time, state })` gets one `faceFrame` per face (face width, angle, key points and an `at(anchor, side, up)` helper measured in face widths).

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

Built with React 19, Vite, Tailwind CSS v4, Konva and Framer Motion. Deployed on Vercel (`vercel.json` rewrites the client routes).
