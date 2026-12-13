# Roadmap

This document distinguishes current source functionality from planned work. A checked box means implemented in source, not necessarily device-tested.

## M0 — Pure manual engine (current baseline)

- [x] Single-file HTML app.
- [x] Manual renderer paste and load.
- [x] Built-in Synthwave example.
- [x] OffscreenCanvas Worker preview.
- [x] Deterministic WebCodecs MP4 export.
- [x] Music upload and frequency-band analysis.
- [x] Kokoro-82M TTS in WASM q8.
- [x] Best-effort persistent browser cache for eligible model assets.
- [ ] Desktop browser integration QA.
- [ ] Android Chrome / Samsung Internet QA.
- [ ] Verify Kokoro second-load cache hits on the target phone.
- [ ] Verify MP4 audio/video sync and output metadata.

## M1 — Pro scene and transition engine

- [ ] User-facing scene list.
- [ ] Add, duplicate, delete and reorder scenes.
- [ ] Per-scene render code and duration.
- [ ] Per-boundary transition selection.
- [ ] Crossfade, Wipe, Slide and Zoom.
- [ ] Adjustable transition duration.
- [ ] Shared transition compositor for preview and export.
- [ ] Transition-aware scrubber and total duration calculation.
- [ ] Memory-conscious reuse of offscreen surfaces.

## M2 — Liquid WebGL background

- [ ] Independent WebGL shader layer.
- [ ] Procedural liquid distortion using 3D simplex noise.
- [ ] Enable/disable toggle.
- [ ] Intensity, speed and opacity controls.
- [ ] Pause rendering when hidden or disabled.
- [ ] WebGL context-loss handling and 2D fallback.
- [ ] Deterministic time input for export rendering.
- [ ] Composite shader output into MP4 frames, not preview-only.

## M3 — Creator workflow

- [ ] Save/load projects locally.
- [ ] Scene templates and reusable code snippets.
- [ ] Export metadata and filename controls.
- [ ] Background/palette presets.
- [ ] Better timeline navigation.

## Explicit non-goals

- No LLM or AI code generation.
- No Groq or other API-key integration.
- No backend requirement.
- No claim that the Worker is a secure sandbox.
- No full desktop NLE replacement in the near term.
