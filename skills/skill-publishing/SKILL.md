---
name: skill-publishing
description: Release a new or changed OpenSilk Agent Skill - home repo, mirror in opensilk-skills, plugin manifest version, CHANGELOG, validation. Use when a SKILL.md is added, renamed or edited in any OpenSilk kit, or before tagging a kit or opensilk-skills release.
---

# Publishing an OpenSilk skill

> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> A released skill states its pinned version and which agents were actually tested.

0. New skill: scaffold with `npm run new-skill -- --name … --home <kit> --needs … --job … --uses … --when …` (compliant draft + registration), then fill the TODO.
1. Edit the skill in its **home** repo only (`registry/skills.json` → `home`). Kit skills depend on the kit's `opensilk.json` and `tools/opensilk.mjs`, so the kit is home.
2. Validate: `node automation/validate-skills/run.mjs --dir <home checkout>`.
3. Mirror: `node automation/validate-skills/run.mjs --mirrors --root .. --fix` copies home → `opensilk-skills/skills/<name>/SKILL.md` byte for byte.
4. In `opensilk-skills`: bump `version` in `.claude-plugin/plugin.json` (trigger/description change = minor, wording = patch), update the index table in README.md and README.vi.md, add a CHANGELOG entry.
5. In the home repo: CHANGELOG entry; run its tests (`npm test`).
6. New skill? Register it in `registry/skills.json`, regenerate `llms.txt` (`npm run sitemap`), and add its trigger phrases to the keyword clusters if they are new search intents.
7. Commit per repo and open PRs; ask the user before pushing tags.
8. skills.sh: there is no submission. The leaderboard lists `hoanganh8389/opensilk-skills` automatically from `npx skills add` telemetry. After a release run `npx skills add hoanganh8389/opensilk-skills --list` (set `DISABLE_TELEMETRY=1` to avoid counting) and check every skill appears. Never inflate installs.
