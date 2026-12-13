# ScriptDraw 2D

A mobile-friendly, single-file Canvas 2D motion graphics tool. Paste JavaScript render functions into scenes, choose transitions, preview the timeline, add narration with local Kokoro TTS, upload music, and export MP4 where WebCodecs is supported.

## Current features

- Manual animation editor using `function render(ctx, time, meta)`.
- Built-in Synthwave renderer.
- Multi-scene list with add, select, reorder and delete controls.
- Per-scene duration and outgoing transition settings.
- Crossfade, Wipe, Slide, Zoom and Cut transitions.
- Adjustable transition duration (0.1–2.0 seconds).
- 9:16 portrait preview with logical 1080×1920 rendering.
- Dedicated rendering Worker using OffscreenCanvas.
- Deterministic WebCodecs MP4 export through `mp4-muxer`.
- Local Kokoro-82M voice generation using WASM q8.
- Best-effort browser Cache Storage for eligible Kokoro model assets.
- MP3/WAV music upload, bass/mid/treble analysis, playback and audio mixing.
- Narration caption timing exposed as `meta.subtitle`.

## Use it

1. Open the GitHub Pages deployment or serve `index.html` from an HTTP server.
2. Select a scene and paste a complete renderer beginning with `function render(ctx, time, meta)`.
3. Use **+ Add Scene** to create additional scenes.
4. Select a scene to edit its code, duration and transition to the next scene.
5. Choose **Load Animation** to compile the complete scene timeline.
6. Preview, pause, seek and reset.
7. Optionally generate narration or upload music.
8. Export MP4 using the desired quality preset.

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
- If the browser cannot encode MP4, the app reports that export is unavailable.
- 1080×1920 at 60fps can be memory- and thermally-intensive on mobile devices. The 720×1280 at 30fps preset is lighter.

## Kokoro caching notes

The TTS Worker attempts to cache eligible successful, non-opaque, non-Range GET responses from Hugging Face and selected module CDNs in Cache Storage. This is best-effort browser caching, not a guaranteed permanent offline package. Browser storage may be unavailable, evicted, or cleared. The model still initialises into memory after each page refresh.

If Kokoro initialisation fails, the app currently falls back to browser speech synthesis for preview and logs the underlying offline-voice error. Browser speech synthesis is not the same as offline Kokoro.

## Architecture and safety

The app is a single `index.html` file with no build step. See [ARCHITECTURE.md](ARCHITECTURE.md), [PROJECT_STATUS.md](PROJECT_STATUS.md), [QA_CHECKLIST.md](QA_CHECKLIST.md) and [ROADMAP.md](ROADMAP.md).

A Worker protects page responsiveness but is not a hardened JavaScript sandbox. The source validator is a basic filter, not a security boundary. Do not treat pasted renderer code as trusted or expose secrets to it.

## Remaining work

The multi-scene transition engine is implemented in source but still needs browser/device QA. The procedural WebGL liquid background remains planned and must be integrated into both preview and export before it can be considered complete.
