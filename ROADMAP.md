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

## M2 — Liquid WebGL background (implemented in source; GPU QA pending)

- [x] Worker-owned OffscreenCanvas WebGL layer.
- [x] GLSL procedural liquid distortion using 3D simplex noise.
- [x] Enable/disable toggle.
- [x] Intensity, speed and opacity controls.
- [x] Deterministic time input from render timestamp.
- [x] Composite shader output into preview and MP4 frames.
- [x] WebGL initialisation failure and context-loss warning path.
- [ ] Compile and visually inspect shader on desktop and Android GPUs.
- [ ] Measure mobile GPU use, heat and battery consumption.


## M3 — Keyframe motion engine foundation (implemented in source; QA pending)

- [x] Versioned per-scene motion data with stable IDs.
- [x] Scene-local keyframe times.
- [x] Deterministic evaluator shared by preview and MP4 export through the render Worker.
- [x] Numeric, angle, vec2, RGBA colour and discrete interpolation.
- [x] Linear, Ease In, Ease Out, Ease In/Out, Back Out and Elastic Out easing.
- [x] Expose evaluated values through `meta.motion` while preserving the renderer contract.
- [x] Per-scene JSON editor, validation, invalid-text retention and reset example.
- [x] Synthwave `titleX` proof of concept.
- [x] Node unit-test file for evaluator edge cases.
- [ ] Run `node --test motion-engine.test.mjs` in a local Node environment.
- [ ] Browser QA: scrub, play, edit JSON live, switch scenes and export MP4.
- [ ] Verify scene transition boundaries and performance on Android Chrome / Samsung Internet.

## M4 — Creator workflow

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
