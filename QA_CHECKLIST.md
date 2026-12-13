# QA Checklist

Mark an item complete only after actually performing the test. Record browser/device and date for each run.

## Baseline application

- [ ] App loads without uncaught console errors.
- [ ] Built-in Synthwave renderer loads automatically.
- [ ] Manual renderer accepts valid code and rejects invalid signatures.
- [ ] Play, Pause, seek and Reset work.
- [ ] Worker crash/timeout is reported and controls recover.
- [ ] Mobile layout remains usable in portrait orientation.

## Multi-scene editor

- [ ] Add a scene and confirm it appears in the list.
- [ ] Select scenes and verify each retains its own code and settings.
- [ ] Reorder scenes and verify timeline order changes.
- [ ] Delete a scene and verify the final remaining scene cannot be deleted.
- [ ] Change scene duration and verify total timeline duration updates after Load Animation.
- [ ] Confirm total project duration above 60 seconds is rejected.
- [ ] Confirm each scene runs with local time starting at zero.

## Transitions

- [ ] Crossfade transition.
- [ ] Wipe transition.
- [ ] Slide transition.
- [ ] Zoom transition.
- [ ] Cut / no transition.
- [ ] Transition duration slider (0.1–2.0 seconds).
- [ ] Seeking into/out of transitions renders the expected frame.
- [ ] Very short adjacent scenes do not overlap transition windows incorrectly.
- [ ] Preview and MP4 export use identical transition timing and composition.

## Liquid WebGL background

- [ ] Enable/disable toggle.
- [ ] GLSL shader compiles on target WebGL implementation.
- [ ] 3D simplex noise produces a flowing liquid distortion.
- [ ] Intensity, speed and opacity controls update the shader.
- [ ] WebGL canvas resizes for preview/export dimensions.
- [ ] Shader output is included in MP4 export.
- [ ] WebGL unavailable path disables shader and leaves 2D renderer usable.
- [ ] WebGL context-loss path disables shader without breaking the renderer.
- [ ] Shader rendering pauses when disabled.
- [ ] Mobile GPU use, heat and battery consumption are acceptable.

## Rendering and export

- [ ] OffscreenCanvas preview displays correctly.
- [ ] WebCodecs H.264 support is checked before export.
- [ ] Export uses frame time `i / fps`.
- [ ] Exported MP4 opens and has expected resolution, duration and frame rate.
- [ ] Verify 1080p 60fps and 720p 30fps modes independently.
- [ ] Verify long exports do not exhaust mobile memory.
- [ ] Check exported audio/video synchronisation.

## Audio and TTS

- [ ] MP3/WAV upload decodes and previews.
- [ ] Bass/mid/treble metadata changes with uploaded music.
- [ ] Music is included in MP4 when AAC encoding is supported.
- [ ] Kokoro model initialises in the TTS Worker using WASM q8.
- [ ] Second-run model assets are served from Cache Storage where eligible.
- [ ] Cache warnings and unsupported Cache Storage are handled.
- [ ] Browser speech fallback is distinguishable from Kokoro output.
- [ ] Narration and music mix without clipping or timing drift.

## Target browsers/devices

- [ ] Desktop Chrome
- [ ] Android Chrome — Samsung Galaxy S24 Exynos
- [ ] Samsung Internet
- [ ] Browser without WebCodecs H.264 support
- [ ] Browser without WebGL support


## Keyframe motion engine

- [ ] Open the default scene and confirm the Synthwave title follows the default `titleX` track.
- [ ] Edit a numeric track and confirm the preview updates without recompiling the animation.
- [ ] Enter invalid JSON; confirm the text remains intact and an error is shown.
- [ ] Switch scenes with valid and invalid motion JSON; confirm each scene retains its own text/data.
- [ ] Test empty, single-keyframe, unsorted and duplicate-time tracks.
- [ ] Test number, angle, vec2, colour and discrete interpolation.
- [ ] Scrub and play across scene boundaries; verify scene-local keyframe time.
- [ ] Export MP4 and compare motion timing with preview.
- [ ] Run `node --test motion-engine.test.mjs`.
