# Distribution playbook: getting developers to use Open Backend skills

[Tiếng Việt](DISTRIBUTION.vi.md)

Skills spread when (1) an agent loads them at the right moment, (2) a developer can try one in under two minutes, (3) there is proof, (4) people hear about them where they already look. The first is enforced by code in this repo; the rest is a routine.

## Campaign: "Why pay AI to solve the same problem twice?" <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

| Step | What the reader gets | Measure |
| --- | --- | --- |
| Awareness | one of the three wastes, with a concrete example | reach, repo visits |
| Activation | the AgentLess one-paste prompt or an input route | first accepted result |
| Adoption | an existing app, capability or Silk reused | recorded reuse |
| Retention | the next agent reads instead of rediscovering | comparable run |
| Contribution | an optional Silk, shared with consent, contributor credited | Silks, contributors |

Content pillars: the three Less, a public Silk of the week, before / after runs, real accounting / CRM / POS cases, input-to-app walkthroughs. Every piece names its task, its Less, the source, measured vs target, and how to reproduce it.

## Open Neuralese in posts and social content <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->

- Lead with Agent Less, then name Open Neuralese as how the agent finds what already exists: "Open Backend is the open-source Neuralese framework for AI-built, accounting-connected business software" is the category; the introduction says what exists today and calls Open Neuralese a draft.
- One post, one asset type, one real example (a Business Silk read back with its open questions, a function found instead of rewritten). Show the status column from POSITIONING; never present a planned asset type as shipped.
- Allowed: "draft open semantic standard", "structured records with provenance and trust status", "projection under a token budget".
- Never say: native latent communication between models, an international Neuralese standard, "Neuralese saves N% tokens", rankings or comparisons. Static measurements are quoted with their scope (11 Silks, about 4% smaller than `show essence`), never as an agent saving.
- Images: the Neuralese name sits under the three Less, not above them; one idea per image (BRAND §5).

## Accounting-connected audience <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->

Lead each channel with one business flow that ends in the books (sale, purchase, stock, debt, cash), then the Less it removes. Drafts and their status: [`content/registry.json`](../content/registry.json); look and templates: [BRAND](BRAND.md). Measure apart, never as one score: search visibility, AI citation accuracy, agent selection when the task fits, adoption, repeat use.

## A. Every skill, automatically (enforced by `npm run audit`)

| Rule | Why it drives adoption | Check |
| --- | --- | --- |
| Name = folder, lowercase-hyphen, `opensilk-*` | stable install name, brand search | `skill-name`, `skill-brand` |
| Description: the job in the user's words + "Use when …" ≤ 600 chars, names Open Backend | agents choose skills by this line | `skill-trigger`, `skill-description-long`, `skill-brand` |
| Builder skills ask approval before writes and forbid inventing packages/APIs | trust; one bad run ends adoption | `skill-approval`, `skill-no-invent` |
| Under 300 lines, detail in reference files | fewer tokens per load: the product's own promise | `skill-size` |
| "90%" only as a target | credibility | `claims-*` |
| Registered in `registry/skills.json`, mirrored in opensilk-skills | one catalog, one install command | `skill-unregistered`, `validate-skills --mirrors` |

New skill: `npm run new-skill -- --name opensilk-pos --home opensilk-erp-kit --needs pos,inventory --job "Build a POS" --uses "open-silk + open-ketoan" --when "the user wants a POS"`. It writes a compliant SKILL.md, registers it and prints the remaining steps (see `skills/skill-publishing`).

## B. Every release (15 minutes)

1. `npm run audit` is 100 for all repos; mirrors in sync; plugin `version` bumped; CHANGELOG written.
2. `npx skills add hoanganh8389/opensilk-skills --list` shows every skill (set `DISABLE_TELEMETRY=1` so the check is not counted).
3. Test triggering in a fresh session with three real requests per skill (see `skills/agent-skill-discovery`); fix descriptions on misses.
4. One post per release (`skills/technical-content-writer`): the problem, one command that runs today, the benchmark link or "target" wording.

## C. Where developers find skills (do once, then maintain)

| Place | Action | Done by |
| --- | --- | --- |
| skills.sh | repo listed automatically from `npx skills add` telemetry; put the command in every README | automatic |
| Claude Code plugin marketplace | `/plugin marketplace add hoanganh8389/opensilk-skills` in every README | done |
| GitHub | description, topics, pins (agent-kit, skills, benchmarks, erp, accounting, crm), social preview image, Releases with notes | `npm run sync`; pins and image by hand |
| Awesome lists (Claude Code skills, agent skills, Cursor rules, ERP/accounting) | one PR each, after benchmarks have a first result | owner, with `skills/community-seeding` drafts |
| dev.to / Hashnode (EN), Viblo / Vietnamese groups (VI) | tutorial: "Build a POS that posts to a real ledger with Claude Code" | owner |
| Hacker News, Reddit r/ClaudeAI | Show HN with the benchmark method, not the claim | owner, after first results |

## D. Make the first two minutes work

- Every README has a copy-paste prompt block and an install line per agent (`docs/INSTALL.md` in opensilk-skills).
- `opensilk-start` is the single recommended entry point; it picks the kit.
- Examples folders show real requests ("furniture retailer CRM", "POS to ledger") rather than API lists.

## E. Proof (the bottleneck)

Nothing converts like a number with a method. Priority order: run `crm-contacts` N=5 per arm → publish medians in opensilk-benchmarks → then quote them via `skills/benchmark-publishing`. Until then every claim stays "target".

## F. Measure

`npm run visibility` monthly; skills.sh installs and GitHub traffic (Insights → Traffic, 14-day window, copy it into `reports/`) weekly. Work on the two weakest keyword clusters. Never inflate installs or stars.
