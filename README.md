# ScriptDraw 2D

A mobile-friendly, single-file Canvas 2D animation tool. Paste a JavaScript renderer, preview it, add narration with local Kokoro TTS, upload music, and export an MP4 where the browser supports WebCodecs.

## Current features

- Manual animation editor using the `function render(ctx, time, meta)` contract.
- Built-in Synthwave example loaded at startup.
- 9:16 portrait output with a responsive preview.
- Rendering and renderer compilation in a dedicated Web Worker using OffscreenCanvas.
- Deterministic frame-by-frame MP4 export through WebCodecs and `mp4-muxer`.
- Optional local Kokoro-82M voice generation using WASM q8.
- Browser Cache Storage caching for eligible Kokoro model assets, plus a persistent-storage request.
- Optional MP3/WAV music upload, audio analysis (bass/mid/treble), preview playback and MP4 audio mixing.
- Narration captions are generated from the narration text and can be used by renderers through `meta.subtitle`.

## Use it

1. Open the deployed GitHub Pages site or serve `index.html` from a local HTTP server.
2. Paste a complete function beginning with `function render(ctx, time, meta)`, or use the built-in Synthwave renderer.
3. Select **Load Animation**.
4. Use Play, Pause, the scrubber and Reset preview.
5. Optionally enter narration and select **Preview Audio**. The first Kokoro model initialisation may require network access; later reuse depends on browser cache availability and retention.
6. Optionally upload an MP3 or WAV file.
7. Select an export quality and choose **Export MP4**.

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

The editor currently exposes one manual renderer. The Worker has an internal scene-array renderer and a fixed crossfade implementation, but there is not yet a user-facing multi-scene/timeline editor or selectable transition UI.

## Export and compatibility

- MP4 export requires WebCodecs H.264 support and a working dynamic import of `mp4-muxer`.
- If the browser cannot encode MP4, the app reports that export is unavailable; it does not silently claim to have produced an MP4.
- Export uses deterministic timestamps derived from frame index / frame rate.
- 1080×1920 at 60fps can be memory- and thermally-intensive on mobile devices. The 720×1280 at 30fps option is the lighter preset.

## Kokoro caching notes

The TTS Worker attempts to cache eligible successful, non-opaque, non-Range GET responses from Hugging Face and selected module CDNs in Cache Storage. This is best-effort browser caching, not a guaranteed permanent offline package. Browser storage may be unavailable, evicted, or cleared. The model still needs to initialise into memory after a page refresh.

If Kokoro initialisation fails, the app currently falls back to browser speech synthesis for preview and logs the underlying offline-voice error. Browser speech synthesis is not the same as offline Kokoro.

## Architecture and safety

The app is intentionally a single `index.html` file with no build step. See [ARCHITECTURE.md](ARCHITECTURE.md), [PROJECT_STATUS.md](PROJECT_STATUS.md), [QA_CHECKLIST.md](QA_CHECKLIST.md) and [ROADMAP.md](ROADMAP.md).

A Worker protects page responsiveness but is not a hardened JavaScript sandbox. The source validator and disabled-API list are defense-in-depth only. Do not treat pasted renderer code as trusted or expose secrets to it.

## Current status

The source is committed, but real browser/device QA is still outstanding. In particular, Kokoro cache reuse, WebCodecs export, audio muxing and performance on Android Chrome must be verified on target devices before describing them as tested.
