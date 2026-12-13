# ScriptDraw 2D — Project Status

Repository: Totallynoone/Scriptdraw-2D  
Current working branch for the Pro upgrade: pro-motion-graphics  
Last audited: 2026-12-13  
Source of truth: `index.html`

## Product goal

A lightweight mobile motion-graphics tool where users paste a deterministic Canvas 2D renderer, preview it, optionally add narration/music, and export MP4.

## Implemented in the current source

- [x] Single-file HTML application; no build step.
- [x] Manual JavaScript renderer editor.
- [x] Built-in Synthwave renderer.
- [x] 9:16 preview and logical 1080×1920 render dimensions.
- [x] Dedicated rendering Worker and OffscreenCanvas.
- [x] Worker-side WebCodecs H.264 MP4 export using mp4-muxer 5.1.5.
- [x] Deterministic export frame timestamps based on frame index / FPS.
- [x] Export progress, status reporting and main-thread watchdog.
- [x] Optional MP3/WAV upload and bass/mid/treble analysis.
- [x] Optional music and narration audio mixing for MP4 export where AAC encoding is supported.
- [x] Separate Kokoro TTS Worker using Kokoro-82M, WASM q8.
- [x] Best-effort Cache Storage model-asset caching and persistent-storage request.
- [x] Browser speech synthesis fallback when Kokoro preview generation fails.

## Existing internal functionality not exposed in the UI

- The rendering Worker accepts an array of scene descriptors.
- The Worker calculates a fixed smooth crossfade around scene boundaries.
- The current main-thread editor creates and sends exactly one scene, so these internals do not yet provide a multi-scene workflow.

## Not implemented

- [ ] User-facing scene list / add / duplicate / delete / reorder.
- [ ] Per-scene duration controls.
- [ ] Selectable Crossfade, Wipe, Slide and Zoom transitions.
- [ ] Configurable transition duration.
- [ ] WebGL procedural liquid background.
- [ ] Shader controls and export integration.
- [ ] Project save/load.
- [ ] Automated browser integration tests.

## Known limitations and risks

1. A Worker is not a hardened sandbox. The validator and API disabling are defense-in-depth only.
2. Browser Cache Storage is best-effort. It does not guarantee permanent offline model availability.
3. Kokoro still initialises into RAM on each page load. A cache hit avoids eligible network transfers; it does not persist the loaded model in memory.
4. Some requests, including Range requests, are deliberately bypassed by the current cache wrapper.
5. Browser speech synthesis fallback is not proof that Kokoro works offline.
6. MP4 export depends on WebCodecs H.264 support and dynamic import of mp4-muxer.
7. Audio may be omitted if AAC encoding or muxing fails.
8. 1080×1920 60fps export can cause high memory use, heat and battery drain on mobile.
9. Android Chrome and Samsung Internet have not been device-tested in this audit.

## Current implementation milestone

**M0 — Manual engine baseline:** present in `index.html`; source-level inspection only. Device QA remains outstanding.

**M1 — Pro scene transitions:** planned. Do not claim user-facing scene management or selectable transitions until the UI, preview renderer and export renderer all use the same scene/transition configuration.

**M2 — Liquid WebGL background:** planned. A preview-only shader is insufficient; the effect must also be represented in exported frames or explicitly labelled preview-only.

## QA status

| Area | Source inspection | Browser/device QA |
|---|---|---|
| Manual renderer and Worker | Present | Pending |
| OffscreenCanvas preview | Present | Pending |
| MP4 export | Present | Pending |
| Music analysis/mixing | Present | Pending |
| Kokoro WASM q8 | Present | Pending |
| Kokoro persistent asset cache | Present | Pending |
| Multi-scene UI | Not present | Not applicable |
| Configurable transitions | Not present | Not applicable |
| WebGL shader | Not present | Not applicable |

