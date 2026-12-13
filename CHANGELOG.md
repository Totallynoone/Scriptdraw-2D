# Changelog

## 2026-12-13 — Keyframe motion engine foundation
- Added a versioned per-scene motion data model with stable track/keyframe IDs and scene-local seconds.
- Added deterministic Worker-side evaluation with binary-search segment lookup and stable duplicate-time ordering.
- Added number, angle, vec2, RGBA colour and discrete interpolation.
- Added Linear, Ease In/Out/In-Out, Back Out and Elastic Out easing.
- Exposed evaluated tracks through `meta.motion` without changing the existing renderer signature.
- Added a per-scene JSON editor with validation, error feedback, and reset-to-example control.
- Updated the built-in Synthwave title to demonstrate a `titleX` track.
- Added Node built-in unit tests for the embedded evaluator; browser/device integration QA remains pending.

## 2026-12-13 — Liquid WebGL background
- Added a Worker-owned OffscreenCanvas WebGL background renderer.
- Added a GLSL fragment shader using 3D simplex noise for procedural liquid distortion.
- Added UI controls for enable/disable, distortion intensity, animation speed and opacity.
- Composited the shader below transparent scene layers in the shared renderFrame path, covering preview and MP4 export.
- Added graceful handling for WebGL initialisation failure and context loss.
- Preserved the no-LLM/no-Groq constraint and existing audio/TTS pipeline.
- JavaScript syntax checks passed; GLSL compilation and GPU/browser QA remain outstanding.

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
- Corrected project documentation to describe the actual manual engine and separate implemented features from planned work.
- Expanded QA coverage for scene transitions, TTS caching and WebGL export verification.

## 2026-12-13 — Worker/export architecture revision
- Reworked the app around a manual render-function workflow.
- Preserved the dark responsive UI, Synthwave starter animation and 9:16 preview.
- Kept renderer compilation and rendering in a dedicated Worker.
- Kept Worker-side WebCodecs + mp4-muxer export.
- Added/retained main-thread watchdog handling.
- Added local Kokoro TTS using WASM q8 and browser-side model-asset caching.
- Added music upload, frequency-band analysis and audio mixing.
