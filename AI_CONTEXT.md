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

## Current Pro features

- User-facing multi-scene list: add, select, reorder and delete.
- Per-scene renderer code and duration.
- Per-scene outgoing transition: crossfade, wipe, slide, zoom or cut.
- Configurable transition duration.
- Shared transition compositor for preview and MP4 export.
- Total project duration capped at 60 seconds.
- Procedural WebGL liquid background using GLSL 3D simplex noise.
- Shader enable/disable, intensity, speed and opacity controls.
- Shader is rendered in the Worker and composited in the common renderFrame path used by preview and export.
- Shader context loss/initialisation failure disables the effect and reports a warning.

## Non-negotiable constraints

1. Preserve manual code paste; do not reintroduce AI code generation.
2. Do not add Groq/OpenAI/other API-key integrations.
3. Preserve OffscreenCanvas, deterministic WebCodecs MP4 export, audio mixing, music upload and Kokoro TTS/cache.
4. Ensure preview and export use the same scene, transition and shader render path.
5. Do not claim the Worker is a hardened sandbox.
6. Avoid heavy dependencies or splitting the app into multiple source files without explicit approval.
7. Inspect the current branch before editing; chat summaries may be stale.
8. Do not claim browser/device QA that was not performed.
9. Update PROJECT_STATUS.md, ROADMAP.md, QA_CHECKLIST.md and CHANGELOG.md after meaningful changes.
10. Report changed files, commit SHA, test evidence and remaining unverified work.
