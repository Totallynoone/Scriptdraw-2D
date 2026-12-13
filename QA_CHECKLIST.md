# QA Checklist

Record actual results and browser/device versions when testing. Do not mark a check complete based only on code inspection.

## Startup
- [ ] App loads with no uncaught console errors.
- [ ] Built-in synthwave sample appears without calling Puter.
- [ ] Status changes to Engine ready.
- [ ] Canvas remains 9:16 and displays at mobile viewport sizes.

## Preview
- [ ] Play starts and Pause stops playback.
- [ ] Scrubber seeks to the selected time.
- [ ] Reset returns to time zero.
- [ ] Duration changes update the playback range and renderer metadata.
- [ ] Regenerating replaces the active renderer without reloading the page.
- [ ] Invalid generated source produces a visible error and does not enable broken controls.

## Worker recovery
- [ ] A deliberately non-terminating render is stopped by the main-thread watchdog.
- [ ] After termination, a new generation can start a fresh Worker.
- [ ] A normal render exception is reported without crashing the page.
- [ ] Worker errors do not leave export controls stuck in a disabled state.

## MP4 export
- [ ] WebCodecs H.264 support is detected before encoding.
- [ ] Export uses frame time i / fps.
- [ ] Export progress advances and completes.
- [ ] Downloaded MP4 opens in a standard player.
- [ ] Verify 1080×1920 dimensions, expected duration and 60fps frame rate.
- [ ] Verify no missing, duplicate or blank frames near the beginning/end.
- [ ] Verify a failed encoder or muxer reports an error and restores controls.

## WebM fallback
- [ ] Force MP4 unsupported path.
- [ ] MediaRecorder selects a supported WebM MIME type.
- [ ] Recording runs for the selected duration.
- [ ] Downloaded WebM plays and has the expected approximate duration.
- [ ] UI clearly labels this as real-time WebM, not MP4.

## Target devices
- [ ] Desktop Chrome
- [ ] Android Chrome on Samsung Galaxy S24
- [ ] Samsung Internet
- [ ] A browser without WebCodecs H.264 support

## Security and resource handling
- [ ] Confirm no generated render code is evaluated on the main thread.
- [ ] Confirm Worker termination works when render code blocks its event loop.
- [ ] Confirm no credentials or privileged application APIs are exposed to generated code.
- [ ] Treat deny-list validation as a convenience filter, not a security boundary.
