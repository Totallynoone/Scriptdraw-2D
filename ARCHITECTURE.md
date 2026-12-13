# Architecture

## Product constraints

- Single application source: `index.html`.
- No build step or package manager.
- Mobile-first UI; portrait 9:16 output at 1080×1920.
- Manual JavaScript renderers only; no LLM/API-key integration.
- Rendering and renderer compilation run in a dedicated Worker.
- Kokoro runs in a separate dedicated Worker.

## Main thread

- Owns the UI, scene list and visible canvas.
- Stores scene descriptors: name, source code, duration, versioned motion data, outgoing transition type and transition duration.
- Validates each scene's Motion Data JSON without discarding invalid editor text; sends valid edits to the Worker for immediate preview refresh.
- Sends shader settings (enabled, intensity, speed, opacity) to the rendering Worker.
- Validates the manual function signature and size before sending code to the rendering Worker.
- Transfers the visible canvas to an OffscreenCanvas-backed rendering Worker.
- Owns uploaded music decoding, analysis and preview playback.
- Requests Kokoro speech generation from the TTS Worker and plays returned PCM through Web Audio.
- Builds the final mixed PCM for export when narration/music are available.
- Receives render/export status and progress messages and downloads the final MP4 Blob.
- Uses a watchdog to terminate a Worker that stops responding.

## Scene model

Each scene descriptor sent to the Worker contains:
- `code`: one complete `render(ctx, time, meta)` function.
- `duration`: scene duration in seconds.
- `transition`: outgoing transition to the next scene: `crossfade`, `wipe`, `slide`, `zoom` or `none`.
- `transitionDuration`: transition duration, clamped to 0.1–2.0 seconds.
- `motion`: versioned `{ version: 1, parameters: [...] }` data. Tracks have stable IDs, unique parameter names, a type and scene-local keyframes with stable IDs, time, value and outgoing easing.

The editor supports add, select, reorder and delete. Total project duration is capped at 60 seconds.

## Rendering Worker

- Embeds a pure `MotionEngine` in the Worker; it has no DOM dependencies and is available during preview, seeking and export.
- Normalizes and stably sorts each track's keyframes, then uses binary search to find the active segment at the scene-local timestamp.
- Evaluates number, angle (shortest-path), vec2, RGBA colour and discrete tracks with linear, ease-in, ease-out, ease-in-out, back-out and elastic-out easing.
- Adds evaluated values to the existing renderer metadata as `meta.motion`; the `function render(ctx, time, meta)` signature remains unchanged.
- Uses the same `renderFrame` path for preview and MP4 export, so motion evaluation is deterministic at a given scene-local time.

- Receives a scene descriptor array through `init` / `compile`.
- Compiles each render function in the Worker.
- Owns the preview OffscreenCanvas and a separate OffscreenCanvas for export.
- Renders deterministic frames for preview seeking and export.
- Reuses transparent offscreen 2D layers while scenes are rendered and transitions are active.
- Uses the same transition compositor for preview and MP4 export:
  - Crossfade: eased alpha blend.
  - Wipe: incoming scene is revealed from left to right.
  - Slide: outgoing scene moves left as incoming scene enters from right.
  - Zoom: outgoing scene scales out while incoming scene scales in.
  - Cut: no transition.
- Transition timing is centred on the boundary between adjacent scenes and constrained by adjacent scene durations.
- Can render a procedural WebGL background to a separate OffscreenCanvas. A GLSL fragment shader uses 3D simplex noise and uniforms for time, intensity and opacity.
- Composites the WebGL background below transparent scene layers in the common renderFrame path, so preview and MP4 export use the same shader output for a given timestamp.
- Handles WebGL initialisation failure and context-loss by disabling the background and reporting a warning.
- Draws narration captions when the renderer does not appear to draw the active caption itself.
- Encodes MP4 with WebCodecs and `mp4-muxer` 5.1.5.

## Render contract

```js
function render(ctx, time, meta) {
  // Draw one complete frame.
}
```

The Worker supplies logical dimensions, scene duration, frame rate, scene index/count, total duration, audio-reactivity values, subtitle text and evaluated keyframe values in `meta.motion`. Export frame `i` is rendered at `i / fps`.

## TTS Worker and audio

- Dynamically imports Kokoro JS and `onnx-community/Kokoro-82M-v1.0-ONNX`.
- Uses WASM q8 inference.
- Attempts best-effort Cache Storage interception for eligible model/module fetches.
- Generates PCM speech and optionally AAC packets.
- Uploaded MP3/WAV is decoded with AudioContext and analysed into bass/mid/treble envelopes.
- Stereo music PCM and mono narration PCM are mixed at 44.1kHz for export.
- AAC muxing is optional; audio may be omitted if encoding/muxing fails.
- The model must initialise into memory after each reload even when assets are cached.

## Known limitations

- WebGL support and context-loss recovery have not been verified in target mobile browsers.
- Cache Storage does not guarantee permanent offline model availability.
- MP4 export depends on WebCodecs H.264 and dynamic import of mp4-muxer.
- Mobile device QA remains outstanding.
- A Worker is not a hardened JavaScript sandbox. Signature/size checks and keyword filtering are not security boundaries.
