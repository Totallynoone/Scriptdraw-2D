# AI Contributor Context

Read README.md, ARCHITECTURE.md, PROJECT_STATUS.md, ROADMAP.md and QA_CHECKLIST.md before editing.

## Project facts

- Project: ScriptDraw 2D.
- Repository: Totallynoone/Scriptdraw-2D.
- Source of truth: index.html.
- Single-file HTML app; no build step.
- Manual JavaScript renderer contract: `function render(ctx, time, meta)`.
- Rendering Worker uses OffscreenCanvas and WebCodecs MP4 export.
- Separate TTS Worker uses Kokoro-82M with WASM q8.
- Optional uploaded music is analysed for bass/mid/treble reactivity and mixed into export where AAC support permits.
- No LLM, AI code generation, Groq integration or API-key settings feature.

## Current scene implementation

- User-facing multi-scene list supports add, select, reorder and delete.
- Each scene has its own render function and duration.
- Each scene stores an outgoing transition type and duration.
- Transition types: crossfade, wipe, slide, zoom and cut.
- The same Worker compositor is used for preview and export.
- Total timeline duration is capped at 60 seconds.
- WebGL liquid shader background is not implemented yet.

## Non-negotiable constraints

1. Preserve manual code paste; do not reintroduce AI code generation.
2. Do not add Groq/OpenAI/other API-key integrations.
3. Preserve OffscreenCanvas, deterministic WebCodecs MP4 export, audio mixing, music upload and Kokoro TTS/cache.
4. Ensure preview and export use the same scene/transition configuration.
5. Do not claim the Worker is a hardened sandbox.
6. Avoid heavy dependencies or splitting the app into multiple source files without explicit approval.
7. Inspect the current branch before editing; chat summaries may be stale.
8. Do not claim browser/device QA that was not performed.
9. Update PROJECT_STATUS.md, ROADMAP.md, QA_CHECKLIST.md and CHANGELOG.md after meaningful changes.
10. Report changed files, commit SHA, test evidence and remaining unverified work.
