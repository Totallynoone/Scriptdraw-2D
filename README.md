# ScriptDraw 2D

A mobile-friendly, single-file Canvas 2D motion graphics tool. Paste JavaScript render functions into scenes, choose transitions, preview the timeline, optionally add narration with local Kokoro TTS and music, and export MP4 where WebCodecs is supported. A procedural WebGL liquid background can be composited beneath the scene layers.

## Current features

- Manual animation editor using `function render(ctx, time, meta)`.
- Per-scene keyframe motion data exposed as `meta.motion`.
- Deterministic Worker-side keyframe evaluation with numeric, angle, vector, colour and discrete tracks.
- Linear, Ease In, Ease Out, Ease In/Out, Back Out and Elastic Out easing.
- Built-in Synthwave renderer.
- Multi-scene list with add, select, reorder and delete controls.
- Per-scene duration and outgoing transition settings.
- Crossfade, Wipe, Slide, Zoom and Cut transitions.
- Adjustable transition duration (0.1–2.0 seconds).
- 9:16 portrait preview with logical 1080×1920 rendering.
- Dedicated rendering Worker using OffscreenCanvas.
- Worker-side WebCodecs MP4 export using `mp4-muxer`.
- Procedural WebGL background using a GLSL fragment shader with 3D simplex noise.
- Shader enable/disable, intensity, speed and opacity controls.
- Shader background is composited in the same render path used by preview and export.
- Local Kokoro-82M voice generation using WASM q8.
- Best-effort browser Cache Storage for eligible Kokoro model assets.
- MP3/WAV music upload, bass/mid/treble analysis, playback and audio mixing.
- Narration caption timing exposed as `meta.subtitle`.

## Use it

1. Open the GitHub Pages deployment or serve `index.html` from an HTTP server.
2. Select a scene and paste a complete renderer beginning with `function render(ctx, time, meta)`.
3. Edit the scene's **Motion Data (JSON)** panel to define keyframe tracks; use `meta.motion.<name>` inside the renderer.
4. Select **Load Animation** to compile the complete scene timeline.
5. Use **+ Add Scene** to create additional scenes.
6. Select a scene to edit its code, duration and transition to the next scene.
7. Choose **Load Animation** to compile the complete scene timeline.
8. Optionally enable the liquid background and adjust its controls.
9. Preview, pause, seek and reset.
10. Optionally generate narration or upload music.
11. Export MP4 using the desired quality preset.

## Renderer contract

```js
function render(ctx, time, meta) {
  const { width, height } = meta;
  // Draw the complete frame for this timestamp.
}
```

- `ctx`: Canvas 2D rendering context.
- `time`: elapsed seconds within the current scene.
- `meta.width` / `meta.height`: logical render dimensions (1080×1920).
- `meta.duration`: current scene duration.
- `meta.fps`: preview/export frame rate.
- `meta.scene`, `meta.sceneCount`, `meta.totalDuration`: scene metadata.
- `meta.audio.bass`, `mid`, `treble`: normalized music-reactivity values.
- `meta.subtitle`: active narration caption, if any.

Each scene has its own render function. The transition setting belongs to the outgoing scene and controls the boundary to the next scene. Total timeline duration is limited to 60 seconds.

## Export and compatibility

- MP4 export requires WebCodecs H.264 support and a working dynamic import of `mp4-muxer`.
- Export frame `i` is rendered at `i / fps`.
- The WebGL background is generated from the frame timestamp in the Worker and composited into both preview and export.
- If WebGL is unavailable or its context is lost, the liquid background is disabled and the rest of the renderer remains usable.
- If the browser cannot encode MP4, the app reports that export is unavailable.
- 1080×1920 at 60fps can be memory- and thermally-intensive on mobile devices. The 720×1280 at 30fps preset is lighter.

## Kokoro caching notes

The TTS Worker attempts to cache eligible successful, non-opaque, non-Range GET responses from Hugging Face and selected module CDNs in Cache Storage. This is best-effort browser caching, not a guaranteed permanent offline package. Browser storage may be unavailable, evicted, or cleared. The model still initialises into memory after each page refresh.

If Kokoro initialisation fails, the app currently falls back to browser speech synthesis for preview and logs the underlying offline-voice error. Browser speech synthesis is not the same as offline Kokoro.

## Architecture and safety

The app is a single `index.html` file with no build step. See [ARCHITECTURE.md](ARCHITECTURE.md), [PROJECT_STATUS.md](PROJECT_STATUS.md), [QA_CHECKLIST.md](QA_CHECKLIST.md) and [ROADMAP.md](ROADMAP.md).

A Worker protects page responsiveness but is not a hardened JavaScript sandbox. The source validator is a basic filter, not a security boundary. Do not treat pasted renderer code as trusted or expose secrets to it.

## Remaining work

The scene, transition and shader features are implemented in source but still require browser/device QA. In particular, verify WebGL support/context-loss behaviour, MP4 export parity, Kokoro cache reuse and performance on Android Chrome before describing them as tested.


## Keyframe motion data

Each scene owns a versioned motion object with stable track and keyframe IDs. Keyframe times are scene-local seconds. The renderer receives evaluated values through `meta.motion`, so existing render functions remain compatible. For example, the built-in Synthwave renderer reads `meta.motion.titleX`.

Supported track types: `number`, `angle`, `vec2`, `color` (RGBA object), and `discrete`. Supported easing names: `linear`, `easeIn`, `easeOut`, `easeInOut`, `backOut`, and `elasticOut`. Invalid JSON is retained in the editor and reported; it is not silently discarded. Run `node --test motion-engine.test.mjs` to exercise the embedded evaluator.
