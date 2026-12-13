# ScriptDraw 2D — Project Status

Repository: Totallynoone/Scriptdraw-2D  
Default branch: main  
Milestone: M0 — single-file animation prototype  
Last updated: 2026-12-13  
Status: Implementation committed; browser/device QA remains outstanding.

## Product goal
A mobile-friendly prompt-to-animation web app. The user describes a vertical motion graphic, Puter.js generates a deterministic Canvas 2D render function, the app previews it at 1080×1920, and the user exports a short video.

## Current implementation
- Single-file app in index.html; no build step.
- Tailwind CDN for UI styling and Puter.js for AI generation.
- 9:16, 1080×1920 Canvas preview.
- Built-in synthwave fallback animation.
- Generated code is validated and compiled in a dedicated Web Worker, not the page main thread.
- Worker owns a private OffscreenCanvas and renders preview frames to ImageBitmap; main thread displays them on the visible HTML canvas.
- Worker-side frame-by-frame MP4 encoding uses WebCodecs and mp4-muxer 5.1.5 when supported.
- Main-thread watchdog can terminate an unresponsive Worker.
- MediaRecorder WebM fallback is attempted when MP4/WebCodecs is unavailable.
- Duration selector: 5, 10 or 15 seconds.
- Playback, seeking, generated-code viewer, status and export progress UI.

## Known limitations
1. Not security-hardened. A Worker is not a complete JavaScript sandbox. Keyword filtering and removal of selected APIs are defense-in-depth only and can be bypassed. Treat generated code as untrusted; do not expose secrets or privileged capabilities.
2. WebM fallback is real-time. It records the visible preview and is not deterministic frame-by-frame export or MP4.
3. Browser support varies. WebCodecs H.264, Worker OffscreenCanvas, dynamic module import in Workers and MediaRecorder codec support need target-browser testing.
4. No persistence. Prompts and generated code are not saved across reloads.
5. No timeline or keyframe editor. Current workflow is prompt → preview → export.
6. No automated test suite or verified Android QA. Do not claim device testing until performed.
7. Validator checks the expected function signature and a limited forbidden-token list; it is not a parser or security boundary.
8. 1080×1920 60fps export may use significant memory and processing time on mobile.

## QA status
| Area | Status |
|---|---|
| Single-file architecture | Implemented; browser validation pending |
| Built-in fallback animation | Implemented; visual QA pending |
| Puter.js generation | Implemented; live account/network test pending |
| Worker preview | Implemented; browser test pending |
| Worker watchdog | Implemented; deliberate hang test pending |
| WebCodecs MP4 export | Implemented; supported-device test pending |
| MediaRecorder WebM fallback | Implemented; browser test pending |
| Android Chrome / Samsung Internet | Not verified |
| Automated tests | Not added |

## Next priorities
1. Run syntax and runtime checks in a desktop browser and Android Chrome.
2. Verify preview, pause, seek, duration changes, regeneration and Worker recovery.
3. Verify MP4 muxing and inspect duration, frame count, resolution and frame rate.
4. Verify WebM fallback independently.
5. Improve source validation and document the Worker threat model honestly.
6. Add save/load only after core preview/export stability.
7. Keep the app single-file unless the owner explicitly changes that constraint.

## Instructions for future AI contributors
- Read README.md and ARCHITECTURE.md before editing.
- index.html is the source of truth.
- Preserve single-file/no-build-step design unless explicitly asked to change it.
- Never claim browser, Android or export QA unless actually performed.
- Never execute AI-generated render code on the main thread.
- Export frame i must use time i / fps.
- A Worker is not a hardened sandbox.
- Update this file and CHANGELOG.md whenever implementation or QA status changes.
