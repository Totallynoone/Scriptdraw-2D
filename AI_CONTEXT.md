# AI Contributor Context

Read README.md, PROJECT_STATUS.md and ARCHITECTURE.md before making changes.

## Non-negotiable project facts
- Project: ScriptDraw 2D.
- Repository: Totallynoone/Scriptdraw-2D.
- Source of truth: index.html.
- Architecture: single-file HTML app; no build step.
- Target: mobile browser, 1080×1920 portrait canvas, prompt-generated Canvas 2D motion graphics.
- AI provider: Puter.js.
- Generated contract: function render(ctx, time, meta) { ... }.
- Generated code must never execute on the main thread.
- Preferred export: deterministic Worker-side WebCodecs MP4 encoding with mp4-muxer.
- Fallback: real-time MediaRecorder WebM, clearly labelled as WebM.
- A Worker is not a hardened sandbox. Never claim complete security isolation.
- Do not add dependencies, split source files, or change architecture without explicit approval.

## Contributor rules
1. Inspect current code before editing; do not assume old chat summaries describe the current branch.
2. Preserve existing working UI and functionality unless explicitly asked to replace it.
3. Keep export frame timing deterministic.
4. Check browser API support and handle unsupported paths honestly.
5. Do not claim tests passed unless actually run.
6. Update PROJECT_STATUS.md and CHANGELOG.md with meaningful implementation changes.
7. Report files changed, commit SHA and remaining untested work.
