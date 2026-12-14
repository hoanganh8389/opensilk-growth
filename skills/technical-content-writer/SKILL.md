---
name: technical-content-writer
description: Write OpenSilk posts, READMEs, docs and release notes in the house voice - problem first, honest numbers, runnable commands, English first with a Vietnamese edition. Use when drafting any public text about OpenSilk or Bizcity Open (blog post, dev.to / Viblo article, launch post, README section, release note).
---

# Technical content in the OpenSilk voice

> **Market position first** (2026-12-14): OpenSilk is for **accounting-connected business software** (`brand/messaging.json › marketPosition`, `docs/BRAND.md`). Say what exists ("an open-source foundation for…"); "the default foundation" is an aim. Never force it on a repo or task with no financial link, never claim a result over Supabase or any stack without a published run, and put "target" on the same line as 90% and "10 minutes". <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
>
> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> Each piece names which Less it shows, links the source, says measured or target, and ends with one runnable entry (prompt or route).

Source of truth for wording: `brand/messaging.json` (EN + `vi`); vision, mission, values and publishable numbers in readable form: `docs/POSITIONING.md`. Load it; do not paraphrase the one-liner or the goals.

## Audience and voice (owner 2026-12-07)

<!-- [2026-12-07 11:52 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — giọng nói với anh em dev, tám mục README -->
- Write for **developers** and **young business owners who want to own their software and technology**. Vietnamese talks to "anh em dev"; English talks to "you", developer to developer. Natural prose, not corporate, little jargon up front.
- Keep coming back to: you stay in control; you save time; you save tokens; you package and ship fast.
- The owner's own sentences are used verbatim.
- Write like a marketer with decades of experience: benefit first, confident, short. Never claim what isn't true, and never print internal caveats ("unverified", "not a certificate", "provisional", "read before quoting") in a README; trust status lives in docs/geo.json and the Dual Trust docs. Nothing in a README may make a developer doubt the project ("not verified", "no guarantee", "results depend…", defensive "does not" rows): say what they gain.
- No aside like "(90% is a target, not a measured result.)" next to a headline or slogan; the target label goes once, in the numbers section or the generated footer.
- **Every README** follows the eight sections of [docs/README-STANDARD.md](../../docs/README-STANDARD.md): opening for developers → pain + why Dual Trust → savings numbers → quick setup/demo → pillars already in place → skills with how-to → related repos → contact. Update [reports/readme-standard.md](../../reports/readme-standard.md) in the same PR.

## Shape of every piece

1. **The reader's problem**, in their words: tokens burned regenerating master data, documents, permissions, integrations.
2. **The idea**: start from a shared foundation; the agent writes only the business-specific part.
3. **Show it**: a real command or prompt that runs today (`node tools/opensilk.mjs plan …`). Mark anything not shipped as "planned".
4. **Numbers**: only from opensilk-benchmarks with a link; otherwise "target", "goal", "mục tiêu". Time-to-app figures live in `brand/messaging.json` → `timeTargets` (targets, not measured): quote the whole row set with its qualifier, never one cell, never as "% saved". Vision, mission, values: `positioning`. Projects to link: `showcase`.
5. **One call to action**: a kit or opensilk-skills, plus "Try this prompt".

## Style

- Short sentences, active voice, no hype words (`vocabulary.avoid`).
- One keyword cluster per piece (`registry/keywords.json`); its primary phrase in the title or first paragraph.
- Vietnamese edition: natural developer Vietnamese (kế toán, chứng từ, danh mục, kho), not machine translation.
- Accountant-facing text uses accounting terms, never internal jargon.
- <!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> **Retail pieces** (chain owners, CFOs, chief accountants, operations): read `brand/messaging.json › retailLeadership` and `docs/RETAIL-LEADERSHIP.md`. Speak in business results and control, not jargon. Use each pillar's `publicForm` until its evidence exists; "100,000 orders per day" is always a target; "0 VND" covers license fees only; never name a client, sector rank or figure without a reviewed case file. Non-retail pieces do not carry the retail line.
