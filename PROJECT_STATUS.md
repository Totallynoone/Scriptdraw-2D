# ScriptDraw 2D — Project Status

Repository: Totallynoone/Scriptdraw-2D  
Working branch: pro-motion-graphics  
Last audited: 2026-12-13  
Source of truth: `index.html`

## Implemented in source

- [x] Versioned per-scene keyframe motion data with stable track and keyframe IDs.
- [x] Deterministic Worker-side keyframe evaluation using scene-local time.
- [x] Numeric, angle, vec2, RGBA colour and discrete interpolation.
- [x] Linear, Ease In/Out/In-Out, Back Out and Elastic Out easing.
- [x] `meta.motion` values added to the existing renderer metadata.
- [x] Per-scene JSON editor, validation, invalid-text retention and reset example.
- [x] Synthwave `titleX` motion proof of concept.
- [x] `motion-engine.test.mjs` unit-test suite added.

- [x] Single-file HTML application; no build step.
- [x] Manual JavaScript renderer editor and built-in Synthwave example.
- [x] Multi-scene list: add, select, reorder and delete.
- [x] Per-scene renderer code and duration.
- [x] Per-scene outgoing transition selection: Crossfade, Wipe, Slide, Zoom or Cut.
- [x] Adjustable transition duration (0.1–2.0 seconds).
- [x] Shared transition compositor for preview and export.
- [x] 60-second total timeline limit.
- [x] Procedural WebGL liquid background using GLSL and 3D simplex noise.
- [x] Shader enable/disable, intensity, speed and opacity controls.
- [x] Shader background compositing in the shared preview/export render path.
- [x] WebGL initialisation and context-loss error handling.
- [x] 9:16 preview and logical 1080×1920 render dimensions.
- [x] Dedicated rendering Worker and OffscreenCanvas.
- [x] Worker-side WebCodecs H.264 MP4 export using mp4-muxer 5.1.5.
- [x] Deterministic export frame timestamps based on frame index / FPS.
- [x] Export progress, status reporting and main-thread watchdog.
- [x] Optional MP3/WAV upload and bass/mid/treble analysis.
- [x] Optional music and narration audio mixing where AAC encoding is supported.
- [x] Separate Kokoro TTS Worker using WASM q8.
- [x] Best-effort Cache Storage model-asset caching and persistent-storage request.
- [x] Browser speech synthesis fallback when Kokoro preview generation fails.

## Known limitations and risks

1. Worker isolation is not a hardened JavaScript sandbox.
2. Browser Cache Storage is best-effort; model assets may be evicted or cleared.
3. Kokoro still initialises into RAM on each page load.
4. Range requests are bypassed by the current cache wrapper.
5. Browser speech synthesis fallback is not Kokoro offline speech.
6. MP4 export depends on WebCodecs H.264 support and dynamic import of mp4-muxer.
7. Audio may be omitted if AAC encoding or muxing fails.
8. 1080×1920 60fps export can cause high memory use, heat and battery drain on mobile.
9. Android Chrome and Samsung Internet have not been device-tested.

## QA status

| Area | Source inspection | Browser/device QA |
|---|---|---|
| Manual renderer and Worker | Present | Pending |
| Keyframe motion evaluator | Present; unit tests added | Pending |
| Per-scene Motion JSON editor | Present | Pending |
| Preview/export motion parity | Shared render path | Pending |
| OffscreenCanvas preview | Present | Pending |
| Multi-scene editor | Present | Pending |
| Crossfade/Wipe/Slide/Zoom | Present | Pending |
| Preview/export transition parity | Shared code path | Pending |
| WebGL liquid background | Present | Pending |
| WebGL context-loss handling | Present | Pending |
| MP4 export | Present | Pending |
| Music analysis/mixing | Present | Pending |
| Kokoro WASM q8 | Present | Pending |
| Kokoro persistent asset cache | Present | Pending |

**Important:** JavaScript syntax checks passed for the main page script, rendering Worker source and TTS Worker source after the scene/shader changes. This is not equivalent to browser integration testing or Android device QA. The GLSL shader has not been compiled on an actual target GPU in this audit.

