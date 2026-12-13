# ScriptDraw 2D

A mobile-friendly prompt-to-motion-graphics prototype. Describe a vertical animation, generate a Canvas 2D renderer with Puter.js, preview it on a 1080×1920 canvas, and export a short video.

## Run it
1. Open index.html from a local static web server or static hosting.
2. Allow Tailwind and Puter.js CDN scripts to load.
3. Use the sample synthwave prompt or enter your own.
4. Select a duration and choose Generate with AI.
5. Preview, pause, seek, and export.

The built-in synthwave sample loads at startup without an AI request.

## Export
- Preferred: Worker-side WebCodecs H.264 encoding with mp4-muxer. Produces MP4 when supported.
- Fallback: MediaRecorder records the visible preview as WebM in real time. It is not frame-exact and does not produce MP4.
- Target: 1080×1920, 60 fps, 5–15 seconds.

## Architecture
The app is intentionally a single index.html file with no build step. The main thread owns the UI and Puter.js request. A dedicated Worker owns generated-code compilation, preview rendering and preferred MP4 export. See ARCHITECTURE.md and PROJECT_STATUS.md.

## Security
A Worker is an isolation and responsiveness measure, not a complete JavaScript sandbox. The source validator is a basic filter and can be bypassed. Treat generated JavaScript as untrusted. Do not add secrets, privileged APIs, or sensitive user data to the Worker.

## Current state
Early prototype, not a production video editor. Browser compatibility and Android QA remain outstanding. See PROJECT_STATUS.md for verified versus unverified work.
