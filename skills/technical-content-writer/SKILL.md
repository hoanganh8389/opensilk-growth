---
name: technical-content-writer
description: Write OpenSilk posts, READMEs, docs and release notes in the house voice - problem first, honest numbers, runnable commands, English first with a Vietnamese edition. Use when drafting any public text about OpenSilk or Bizcity Open (blog post, dev.to / Viblo article, launch post, README section, release note).
---

# Technical content in the OpenSilk voice

Source of truth for wording: `brand/messaging.json` (EN + `vi`). Load it; do not paraphrase the one-liner or the goals.

## Shape of every piece

1. **The reader's problem**, in their words: tokens burned regenerating master data, documents, permissions, integrations.
2. **The idea**: start from a shared foundation; the agent writes only the business-specific part.
3. **Show it**: a real command or prompt that runs today (`node tools/opensilk.mjs plan …`). Mark anything not shipped as "planned".
4. **Numbers**: only from opensilk-benchmarks with a link; otherwise "target", "goal", "mục tiêu".
5. **One call to action**: a kit or opensilk-skills, plus "Try this prompt".

## Style

- Short sentences, active voice, no hype words (`vocabulary.avoid`).
- One keyword cluster per piece (`registry/keywords.json`); its primary phrase in the title or first paragraph.
- Vietnamese edition: natural developer Vietnamese (kế toán, chứng từ, danh mục, kho), not machine translation.
- Accountant-facing text uses accounting terms, never internal jargon.
