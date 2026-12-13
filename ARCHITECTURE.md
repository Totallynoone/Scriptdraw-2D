# Architecture

## Product constraints

- Single application source: `index.html`.
- No build step or package manager.
- Mobile-first UI; portrait 9:16 logical output at 1080×1920.
- Main UI and app state live on the page main thread.
- Rendering and renderer compilation run in a dedicated Worker.
- Kokoro runs in a separate dedicated Worker.
- No LLM, prompt-generation provider, Groq integration or user API-key flow.

## Main thread

- Owns the visible HTML canvas and UI controls.
- Validates the manual function signature and size before sending code to the rendering Worker.
- Transfers the visible canvas to an OffscreenCanvas-backed rendering Worker; after Worker replacement, a fresh canvas element is created because a transferred canvas cannot be transferred again.
- Owns uploaded music decoding, analysis and preview playback.
- Requests Kokoro speech generation from the TTS Worker and plays returned PCM through Web Audio.
- Builds the final mixed PCM for export when narration/music are available.
- Receives render/export status and progress messages and downloads the final MP4 Blob.
- Uses a watchdog to terminate a Worker that stops responding.

## Rendering Worker

- Receives one or more scene descriptors through `init` / `compile`.
- Compiles each `render(ctx, time, meta)` function in the Worker.
- Owns the preview OffscreenCanvas and a separate OffscreenCanvas for export.
- Renders deterministic frames for preview seeking and export.
- Contains a scene-array abstraction and a fixed-duration smooth crossfade around scene boundaries. The current UI sends one scene, so multi-scene editing is not exposed yet.
- Draws narration captions when the renderer does not appear to draw the active caption itself.
- Encodes MP4 with WebCodecs and `mp4-muxer` 5.1.5.
- Sends export progress and the completed Blob to the main thread.

## Render contract

```js
function render(ctx, time, meta) {
  // Draw one complete frame.
}
```

The Worker supplies logical dimensions, scene duration, frame rate, scene index/count, total duration, audio-reactivity values, subtitle text and video-background availability.

Export frame `i` is rendered at `i / fps`. Keep renderers deterministic for identical inputs. Avoid unbounded loops, external state and side effects.

## TTS Worker

- Dynamically imports Kokoro JS and the `onnx-community/Kokoro-82M-v1.0-ONNX` model.
- Uses WASM q8 inference.
- Attempts best-effort Cache Storage interception for eligible model/module fetches.
- Generates PCM speech and optionally encodes AAC packets when WebCodecs AudioEncoder supports the configuration.
- The model must initialise into memory after each page reload even when its assets are cached.
- If offline Kokoro fails, the main thread uses browser speech synthesis as a preview fallback.

## Audio pipeline

- Uploaded MP3/WAV is decoded with AudioContext.
- Bass, mid and treble envelopes are calculated for renderer metadata.
- Stereo PCM is resampled to 44.1kHz for export.
- Narration PCM is mixed with music and clipped to the valid floating-point range before AAC encoding.
- AAC muxing is optional; an MP4 may be exported without audio if audio encoding/muxing fails.

## Current scene/transition limitations

The Worker already accepts an array of scene descriptors, but the visible editor currently exposes one manual code field and sends one scene. Its transition implementation is a hard-coded smooth crossfade; there is no scene list, scene duration editor, transition selector or configurable transition duration. Crossfade/Wipe/Slide/Zoom are planned, not implemented.

## Security limitations

The Worker is an isolation/responsiveness boundary, not a complete sandbox. The validator uses signature/size checks and a limited forbidden-token filter; it is not a JavaScript parser or security boundary. Pasted code can potentially escape intended restrictions. Never place credentials or privileged application capabilities in the renderer Worker.

## Browser compatibility

- MP4 export depends on WebCodecs H.264 and dynamic Worker module import.
- OffscreenCanvas and Worker support are required for the current renderer architecture.
- Cache Storage and persistent-storage requests are best-effort; browser policy may reject or evict data.
- Actual Android Chrome/Samsung Internet compatibility has not yet been verified.
