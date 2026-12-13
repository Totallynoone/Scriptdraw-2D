# QA Checklist

Mark an item complete only after actually performing the test. Record browser/device and date for each run.

## Baseline application

- [ ] App loads without uncaught console errors.
- [ ] Built-in Synthwave renderer loads automatically.
- [ ] Manual renderer accepts valid code and rejects invalid signatures.
- [ ] Play, Pause, seek and Reset work.
- [ ] Worker crash/timeout is reported and controls recover.
- [ ] Mobile layout remains usable in portrait orientation.

## Rendering and export

- [ ] OffscreenCanvas preview displays correctly.
- [ ] WebCodecs H.264 support is checked before export.
- [ ] Export uses frame time `i / fps`.
- [ ] Exported MP4 opens and has expected resolution, duration and frame rate.
- [ ] MP4 muxer failure reports an actionable error.
- [ ] Verify 1080p 60fps and 720p 30fps modes independently.
- [ ] Verify long exports do not exhaust mobile memory.
- [ ] Check exported audio/video synchronisation.

## Audio and TTS

- [ ] MP3 upload decodes and previews.
- [ ] WAV upload decodes and previews.
- [ ] Bass/mid/treble metadata changes with uploaded music.
- [ ] Music is included in MP4 when AAC encoding is supported.
- [ ] Kokoro model initialises in the TTS Worker using WASM q8.
- [ ] First-run model download progress is accurate.
- [ ] Second-run model assets are served from Cache Storage where eligible.
- [ ] Cache warnings and unsupported Cache Storage are handled.
- [ ] Incognito / cleared site data behaviour is understood.
- [ ] Browser speech fallback is distinguishable from Kokoro output.
- [ ] Narration and music mix without clipping or timing drift.

## Pro scene editor (planned)

- [ ] Add, duplicate, delete and reorder scenes.
- [ ] Scene duration controls update total timeline duration.
- [ ] Crossfade transition.
- [ ] Wipe transition.
- [ ] Slide transition.
- [ ] Zoom transition.
- [ ] Transition duration slider.
- [ ] Seeking across transition boundaries renders the correct frame.
- [ ] Preview and MP4 export render pixel-consistent transition timing.

## Liquid WebGL background (planned)

- [ ] WebGL context initialises and resizes correctly.
- [ ] Toggle pauses/releases shader work when disabled.
- [ ] Shader controls update the visible effect.
- [ ] Context loss is handled.
- [ ] Fallback works when WebGL is unavailable.
- [ ] Shader background is included in exported MP4 frames.
- [ ] Mobile GPU use, heat and battery consumption are acceptable.

## Target browsers/devices

- [ ] Desktop Chrome
- [ ] Android Chrome — Samsung Galaxy S24 Exynos
- [ ] Samsung Internet
- [ ] Browser without WebCodecs H.264 support
- [ ] Browser without WebGL support
