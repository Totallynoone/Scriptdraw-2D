# AI Contributor Context

Read README.md, ARCHITECTURE.md, PROJECT_STATUS.md, ROADMAP.md and QA_CHECKLIST.md before editing.

## Project facts

- Project: ScriptDraw 2D.
- Repository: Totallynoone/Scriptdraw-2D.
- Source of truth: index.html.
- Current architecture: single-file HTML; no build step.
- Main workflow: manual JavaScript render function → Worker preview → WebCodecs MP4 export.
- Renderer contract: `function render(ctx, time, meta)`.
- Rendering Worker uses OffscreenCanvas.
- Separate TTS Worker uses Kokoro-82M with WASM q8.
- Kokoro assets are cached best-effort through Cache Storage; this does not guarantee permanent offline operation.
- Optional uploaded music is analysed for bass/mid/treble reactivity and mixed into export when AAC support permits.
- There is no LLM, prompt generation, Groq integration, or API-key settings feature.

## Current implementation facts

- The UI sends exactly one manual scene.
- The Worker has an internal scene array and a fixed smooth crossfade around scene boundaries.
- There is no user-facing scene list, duration editor, transition selector or configurable transition duration yet.
- There is no WebGL shader background yet.

## Non-negotiable constraints

1. Preserve manual code paste; do not reintroduce AI code generation.
2. Do not add Groq/OpenAI/other API-key integrations.
3. Preserve OffscreenCanvas, deterministic WebCodecs MP4 export, audio mixing, music upload and Kokoro TTS/cache.
4. Do not claim the Worker is a hardened sandbox.
5. Ensure preview and export use the same scene, transition and background render pipeline.
6. Avoid introducing heavy dependencies or splitting the app into multiple source files without explicit approval.
7. Inspect the current branch before editing; chat summaries may be stale.
8. Do not claim tests/device QA that were not actually performed.
9. Update PROJECT_STATUS.md, ROADMAP.md, QA_CHECKLIST.md and CHANGELOG.md after meaningful changes.
10. Report changed files, commit SHA, test evidence and remaining unverified work.
