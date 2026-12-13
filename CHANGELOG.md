# Changelog

## 2026-12-13 — Worker/export architecture revision
- Reworked the app around the supplied DeepSeek UI and prompt-to-animation flow.
- Preserved the dark responsive UI, synthwave starter prompt, 9:16 preview and built-in fallback renderer.
- Kept generated-code compilation and rendering in a dedicated Worker.
- Moved preferred WebCodecs + mp4-muxer export into the Worker; removed main-thread evaluation of generated code.
- Added a main-thread watchdog and Worker restart path.
- Worker now creates its own OffscreenCanvas; the visible HTML canvas retains its main-thread drawing context.
- Added export progress, duration updates, code viewer and explicit WebM fallback messaging.
- Added project status, architecture and AI contributor documentation.
- Browser and Android QA remain unverified; see PROJECT_STATUS.md.
