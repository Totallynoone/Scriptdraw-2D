# Changelog

## 2026-12-13 — Multi-scene transition engine
- Added a scene list with add, select, reorder and delete controls.
- Added per-scene render code and duration controls.
- Added per-scene outgoing transition selection: Crossfade, Wipe, Slide, Zoom or Cut.
- Added adjustable transition duration from 0.1 to 2.0 seconds.
- Added a shared transition compositor used by preview and WebCodecs export.
- Added a 60-second total timeline limit to match the export ceiling.
- Preserved the manual render-function workflow, OffscreenCanvas Worker, Kokoro TTS, music analysis and audio mixing.
- Added source-level syntax validation for the main page, rendering Worker and TTS Worker.
- Browser integration and Android device QA remain outstanding.

## 2026-12-13 — Pro upgrade branch: documentation and architecture audit
- Created the isolated `pro-motion-graphics` branch from the current `main` baseline.
- Corrected README.md, ARCHITECTURE.md, PROJECT_STATUS.md and AI_CONTEXT.md to describe the actual manual engine.
- Expanded QA_CHECKLIST.md for scene transitions, TTS caching and future WebGL export validation.
- Reworked ROADMAP.md to separate implemented features from planned shader work.
- No runtime code was changed in this documentation milestone.
- Browser/device QA remained outstanding.

## 2026-12-13 — Worker/export architecture revision
- Reworked the app around a manual render-function workflow.
- Preserved the dark responsive UI, Synthwave starter animation and 9:16 preview.
- Kept renderer compilation and rendering in a dedicated Worker.
- Kept Worker-side WebCodecs + mp4-muxer export.
- Added/retained main-thread watchdog handling.
- Added local Kokoro TTS using WASM q8 and browser-side model-asset caching.
- Added music upload, frequency-band analysis and audio mixing.
