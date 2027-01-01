# README standard for every Bizcity Open / OpenSilk repository

**English** · [Tiếng Việt](README-STANDARD.vi.md)

<!-- [2026-12-07 11:52 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — owner 2026-12-07: every README talks to developers and young business owners who want to own their software; eight fixed sections; no "(90% is a target…)" aside next to the headline -->

This page is mandatory for the README of **100% of the owner's repositories** (public and private, except forks, archived and empty repos). Repositories other people build from a kit or skill (profile `business`) are exempt.

## Who we write for

- **Developers** who want to build business software fast, with AI, without rebuilding the foundation.
- **Young business owners** who want to own their software, data and technology instead of being locked into one vendor.

Not investors, not press releases.

## Voice

- Talk to developers as a peer: short sentences, plain prose, natural. English says "you", developer to developer; Vietnamese says "anh em".
- Always come back to four benefits: you **stay in control and own it**; you **save time**; you **save tokens**; you **package and ship fast**.
- Keep jargon out of the opening. Kernel, contract, idempotency and the like belong in the technical part further down.
- When the owner has written a sentence, use it verbatim.
<!-- [2026-12-08 12:14 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: không đưa cảnh báo nội bộ lên README; growth viết như người làm marketing nhiều chục năm -->
- **Write like a marketer with decades of experience.** Lead with what the reader gains, say it with confidence, keep it short. Honesty is kept by what we choose to say, not by printing caveats: never claim what isn't true (no "verified", no unshipped feature as shipped), and leave everything else out.
- **No internal notes in a README.** No "real status, read before quoting", no `unverified`, no "not a certificate / provisional / internal standard, not a legal audit", no "using X does not make your app trustworthy on its own". Trust status lives in `docs/geo.json` and `docs/DUAL-TRUST.md`; rules for the team live in AGENTS.md and the rule docs.
<!-- [2026-12-08 12:20 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: không câu nào gây hoài nghi cho anh em dev -->
- **Nothing that makes a developer doubt the project.** No "not verified", "no evidence report yet", "no guarantee", "real results depend on scope", no defensive "Does not" rows. Say what the reader gains; turn boundaries into benefits ("you don't write the books yourself"). Unfinished work is labelled "planned" in the roadmap, without apology.
- <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus --> **Benefit first never hides a material limit.** A number or comparison that someone can quote on its own (headline, slogan, social snippet, FAQ answer, description) carries its status on the same line ("target", "planned"), or it is dropped. This rule wins over "nothing that makes a developer doubt the project".
- No aside such as "(90% is a target, not a measured result.)" next to the headline or slogan. Elsewhere a short "(target)" next to the figure is enough; the long explanation appears once, in the numbers section (section 3) or the generated footer.
- The claims policy still holds (`brand/messaging.json › claimsPolicy`): no savings percentage, no speed multiplier (the list is `claimsPolicy.forbidden`), no Dual Trust claim while `docs/geo.json` is not `verified`.

## Language per repository

| Repository | README.md | Other edition |
| --- | --- | --- |
| open-silk, opensilk-*, international kits and skills | English | `README.vi.md` |
| open-ketoan, open-cake, open-kiot, open-hub (local) | Vietnamese | `README.en.md` |

Both editions share the voice and the eight sections and change in the same PR.

## Agent Less leads <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

- Every ecosystem README shows the generated `value` block near the top: tagline, the three Less, and **"This repo: Less …"** with what the repo gives (`registry/repositories.json › agentLess`). The repo's own problem and product still come first in its own words; a business repo is not a copy of open-silk.
- <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> **Foundation repos (open-silk, opensilk-growth, bizcity-platform)** show the experience hero in the generated `campaign` block: AI has intelligence. Silks give it experience. → real Open-Kế toán Silks → Three Less. Every other repo keeps KILL SAAS NOW there. Source: `brand/messaging.json › silkExperience`. On open-silk the hero is the H1 (`# AI HAS INTELLIGENCE. SILKS GIVE IT EXPERIENCE.`, VI `# AI CÓ TRÍ THÔNG MINH. SILKS TRAO CHO AI KINH NGHIỆM.`) under the Agent Less banner, and the block does not repeat it (`silkExperience.heroInTitle`). <!-- [2026-12-19 07:11 PM Johnny Chu - Chu Hoàng Anh] EXP — owner 2026-12-19 -->
- **open-backend (registry key `open-silk`) is the exception** <!-- [2027-01-01 11:55 AM Johnny Chu - Chu Hoàng Anh] README-DEV-FRAMEWORK — owner 2027-01-01 --> and uses the open-kiot frame, written for developers: hero H1, vision line, category and stack line (TypeScript, Node.js, PostgreSQL), owner letter, `campaign` block, then what makes it different · ways to use it · quick start · features and progress · preview limits · for AI agents · learn more, `footer` and `contact`. The long text (pitch, capabilities, FAQ, scoreboard) lives in its `docs/OVERVIEW.md`. The eight sections below still apply to every other developer repo.
- Third-party forks and business repos made from a kit carry no forced notice.

## Eight sections, in order

| # | Section | Must have | Must not |
| --- | --- | --- | --- |
| 1 | **Opening that talks to developers** | one positioning line (what this repo helps you do for accounting-connected business software), 2–4 sentences of prose on the benefits: control, time, tokens, fast packaging; "Start with 90% done" as a declaration, no "(target)" (owner 2026-12-22) | an aside next to the slogan, a long jargon paragraph |
| 2 | **The pain, and why Dual Trust** | the developer's real pain (AI builds an app fast, but figures, permissions and upgrades are not necessarily right); how Dual Trust helps: technical standard (OpenSilk Core) + business standard (Business Specs + Open-Kế Toán); the two-axis table quoted from `brand/messaging.json › dualTrust` | claiming Dual Trust before `verified`; status notes or disclaimers |
| 3 | **Savings numbers** | the time-to-working-version table (`timeTargets`, the whole table), measured numbers with date and source (e.g. Trust Scoreboard, test count), the "target" label once here | one cell alone, "% saved", numbers without a source |
| 4 | **Quick setup, demo** | ≤ 3 commands that run today, or a demo link; say what is needed (Docker, Node…); mark anything not shipped "planned" | unreplaced placeholders, long instructions before anything runs |
| 5 | **Framework pillars already in place** | the pillars / capabilities **that exist**, each with its real status (shipped / partial / planned) and a link to code or docs | presenting planned work as shipped |
| 6 | **Skills and how to use them** | related skills (Clone Everything, Excel to Anything, Screenshot to Anything, kits…), one "use it when…" line each plus a sample prompt or command | a bare list of skill names |
| 7 | **Related repositories** | ecosystem repos related to this one (generated `ecosystem` block, or a short hand-written table) | dead links, private repos |
| 8 | **Contact** | the generated `<!-- opensilk:contact:start/end -->` block, under the footer | hand edits inside the marker |

Deep technical material (architecture, contracts, operations, contributing, license) goes **after section 7**, before the footer and contact. Sections 1–6 should read in about two minutes.

## Owner-first template (store-owner product repos) <!-- [2026-12-31 11:56 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — owner 2026-12-31 -->

Applies to open-ketoan, open-cake, open-kiot, open-crm and open-pos. These READMEs address owners of stores and businesses, not developers. They replace the eight sections above: no Agent Less opening, no pain or time-saved section.

**Files.** `README.md` is Vietnamese, `README.en.md` is English, each linking the other. Both change in the same PR.

**Skeleton, in order.**

```text
# <Product name>
**Tiếng Việt** · [English](README.en.md)
*<vision line, brand/messaging.json › ecosystemStrategy>*
> <the owner's letter, verbatim, signed with phone and email>
**<positioning: what it is and for whom>**
<what you can do with it standalone>
<product page> · <get started>
> **Status.** <what works today, what does not, what was not verified>

## How it differs
## Ways to use it          (table: way · what you get · status · guide; standalone first)
## Get started             (commands that run today)
## Features and progress
## Learn more and join     (docs, license, issues)
```

**Rules.**

- At most six `##` sections; aim for 600–900 words per language. Architecture, contracts and contributing notes live in `docs/` or a root document, linked from the last section.
- Phone and email sit above the first `##`, in the letter or, when the repo has no letter, in one contact line. There is no bottom contact block. A letter and its commitments are copied verbatim; no commitment is added to a repo that does not already carry it.
- No `campaign`, `value`, `scoreboard`, `footer` or `contact` block. A repo may keep an extra block named in `extraBlocks`.
- Every status must match evidence in that repo. The claims policy still applies.

**Registry.** A registered repo sets `"readmeTemplate": "owner-first"`; the omitted blocks live once in `registry/repositories.json › readmeTemplates`, and the audit reports `header-contact` when phone or email is missing above the first section. open-crm and open-pos are not in the registry yet: they follow the skeleton by hand.

## Generated blocks

Never edit inside a marker. Run `node automation/readme-blocks/run.mjs --repo <name> --dir <repo> --write`:
`value`, `pitch`, `capabilities` (sections 1–2 and 5 for open-silk), `scoreboard` (section 3), `ecosystem` (section 7), `footer`, `contact` (section 8).

## Checklist per repository

Paste into the PR description when changing a README:

```text
[ ] 1 Opening talks to developers (VI: anh em dev), little jargon, no aside next to the slogan
[ ] 2 Pain + why Dual Trust, two-axis table, no internal status notes or disclaimers
[ ] 3 Savings numbers: full time table + "target" label once; measured numbers with date + source
[ ] 4 Setup in ≤ 3 commands or a demo link
[ ] 5 Pillars already in place, each with real status + link
[ ] 6 Skills, each with "use it when…" + sample prompt/command
[ ] 7 Related repositories
[ ] 8 Contact block under the footer (owner-first repos: phone + email above the first ##, no bottom block)
[ ] English / Vietnamese editions share voice and the eight sections
[ ] node automation/audit-readme/run.mjs --repo <name> --dir <repo> --meta → 0 errors
```

## Repository status

Live table: [reports/readme-standard.md](../reports/readme-standard.md). Update it in the same PR that changes a README.
