# Changelog

## 2026-12-13 — Pro upgrade branch: documentation and architecture audit
- Created the isolated `pro-motion-graphics` branch from the current `main` baseline.
- Rewrote README.md to describe the actual manual-code workflow, Kokoro TTS, Cache Storage behaviour, music analysis and WebCodecs MP4 export.
- Rewrote ARCHITECTURE.md to document the rendering Worker, TTS Worker, audio pipeline and current internal scene-array behaviour.
- Corrected PROJECT_STATUS.md so internal scene-array/crossfade code is not mistaken for a user-facing multi-scene editor.
- Updated AI_CONTEXT.md with the no-LLM/no-Groq constraints and the current architecture.
- Expanded QA_CHECKLIST.md for baseline, TTS cache, transitions and WebGL export verification.
- Reworked ROADMAP.md to separate the existing engine from planned Pro scene and shader features.
- No application runtime code was changed in this documentation milestone.
- Browser/device QA remains outstanding.

## 2026-12-13 — Worker/export architecture revision
- Reworked the app around a manual render-function workflow.
- Preserved the dark responsive UI, Synthwave starter animation and 9:16 preview.
- Kept renderer compilation and rendering in a dedicated Worker.
- Kept Worker-side WebCodecs + mp4-muxer export.
- Added/retained main-thread watchdog handling.
- Added optional local Kokoro TTS using WASM q8 and browser-side model-asset caching.
- Added optional music upload, frequency-band analysis and audio mixing.
- Browser and Android QA remain unverified; see PROJECT_STATUS.md.
