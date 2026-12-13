# Roadmap

This roadmap is a planning document, not a claim that these features are implemented.

## Milestone 0 — Reliable core (current)
- [x] Single-file app shell and responsive dark UI
- [x] 1080×1920 portrait canvas contract
- [x] Built-in synthwave renderer
- [x] Puter.js prompt-to-render-function request
- [x] Worker-only generated-code compilation and preview
- [x] Worker-side WebCodecs MP4 export path
- [x] Real-time WebM fallback path
- [ ] Verify all paths in desktop Chrome
- [ ] Verify all paths in Android Chrome / Samsung Internet
- [ ] Test deliberate infinite-loop and Worker-recovery behavior

## Milestone 1 — Reliability and compatibility
- [ ] Test H.264 profile support and muxer output across target browsers
- [ ] Verify exported MP4 duration, resolution, frame rate and playback
- [ ] Verify MediaRecorder WebM fallback and MIME selection
- [ ] Add visible, actionable errors for unsupported OffscreenCanvas / WebCodecs
- [ ] Add automated static checks for script syntax and required UI elements
- [ ] Measure memory and thermal behavior on mid-range Android hardware

## Milestone 2 — Creator workflow
- [ ] Save and load prompt + generated code locally
- [ ] Add regenerate / revert-to-previous-render controls
- [ ] Add export settings and clear file metadata
- [ ] Add starter prompt presets
- [ ] Add optional background / palette controls

## Milestone 3 — Editing tools
- [ ] Add a lightweight scene/layer model
- [ ] Add keyframe and timing controls
- [ ] Add text styling and reusable animation primitives
- [ ] Add reusable templates without abandoning the simple prompt-first workflow

## Non-goals until core stability
- Full desktop NLE replacement
- Multi-track audio editing
- Arbitrary third-party asset execution
- Claiming generated code is secure merely because it runs in a Worker
