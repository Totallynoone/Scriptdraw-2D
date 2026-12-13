# Architecture

## Constraints
- One application source file: index.html.
- No build step and no package manager requirement.
- Mobile-first UI; portrait 9:16 output at 1080×1920.
- Runtime CDNs: Tailwind CSS, Puter.js, and mp4-muxer 5.1.5 (dynamically imported by the Worker for MP4 export).

## Main thread
- Renders UI and handles user input.
- Calls Puter.js to obtain a render function.
- Performs basic source validation before sending code to the Worker.
- Owns the visible HTML canvas 2D context.
- Receives ImageBitmap preview frames from the Worker and draws them to the visible HTML canvas.
- Updates status and progress; owns watchdog and can terminate a stuck Worker.
- Downloads the final Blob.
- Uses MediaRecorder only for the real-time WebM fallback. It never evaluates generated JavaScript.

## Dedicated Worker
- Creates and owns a private OffscreenCanvas (1080×1920); it does not take over the visible HTML canvas.
- Attempts to disable selected network/storage APIs as defense-in-depth.
- Validates the expected function signature and compiles generated code in the Worker.
- Runs preview rendering and sends ImageBitmap frames to the main thread.
- Encodes MP4 frame-by-frame with WebCodecs and mp4-muxer.
- Export frame time is deterministic: frame index divided by frame rate.

## Render contract
The generated function signature is:
```js
function render(ctx, time, meta) {
  // Draw one complete frame.
}
```
ctx is CanvasRenderingContext2D; time is elapsed seconds; meta is { width, height, duration, fps }. The renderer should draw the full frame every call. Identical inputs should produce identical output. Keep loops bounded and avoid external state or side effects.

## Message protocol
| Message | Direction | Purpose |
|---|---|---|
| init | Main → Worker | Send initial renderer and duration; Worker creates its private OffscreenCanvas |
| compile | Main → Worker | Replace renderer and update duration |
| ready | Worker → Main | Renderer compiled |
| frame | Worker → Main | Transfer preview ImageBitmap |
| play / pause | Main → Worker | Control preview |
| seek | Main → Worker | Render selected time |
| export | Main → Worker | Start deterministic MP4 export |
| progress | Worker → Main | Export progress |
| file | Worker → Main | Return encoded MP4 Blob |
| fallback | Worker → Main | Request WebM fallback |

## Failure handling
- Main-thread watchdog terminates a Worker that stops responding.
- If a Worker is terminated after canvas transfer, the visible canvas element is replaced before a new Worker is started.
- Worker errors are reported in the UI.
- WebM fallback records in real time; it is not a deterministic substitute for MP4.

## Security limitations
A Worker is not a hardened sandbox. Generated JavaScript may reach Worker globals and use language-level escape techniques. Keyword deny-lists and attempts to disable selected APIs are defense-in-depth, not a security guarantee. Never expose credentials or privileged capabilities to generated code. Production use requires a substantially stronger isolation design and a restrictive, tested policy for network/runtime capabilities.
