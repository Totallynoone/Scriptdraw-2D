# Roadmap

A checked box means implemented in source, not necessarily device-tested.

## M0 — Pure manual engine

- [x] Single-file HTML app.
- [x] Manual renderer paste and load.
- [x] Built-in Synthwave example.
- [x] OffscreenCanvas Worker preview.
- [x] Deterministic WebCodecs MP4 export.
- [x] Music upload and frequency-band analysis.
- [x] Kokoro-82M TTS in WASM q8.
- [x] Best-effort persistent browser cache for eligible model assets.

## M1 — Pro scene and transition engine (implemented in source; QA pending)

- [x] User-facing scene list.
- [x] Add, select, reorder and delete scenes.
- [x] Per-scene render code and duration.
- [x] Per-boundary transition selection.
- [x] Crossfade, Wipe, Slide and Zoom.
- [x] Cut / no-transition option.
- [x] Adjustable transition duration.
- [x] Shared transition compositor for preview and export.
- [x] Transition-aware timeline duration and 60-second limit.
- [ ] Browser integration QA for scene editing and all transitions.
- [ ] Verify exported MP4 transition parity and frame timing on target browsers.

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
