# Brand guideline: The Red Thread of Business

[Tiếng Việt](BRAND.vi.md)

<!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — brand guideline for the accounting-connected position -->

How Open Backend looks and sounds. Words come from [`brand/messaging.json`](../brand/messaging.json); this page never becomes a second source for them. Colour values, layouts and templates are a **proposal** until the owner approves them in review; no logo or typeface changes.

## 1. Brand architecture

| Level | Name | Role |
| --- | --- | --- |
| Publisher | Bizcity | designs, sets up and integrates business systems |
| Ecosystem | Bizcity Open | the open-source family |
| Foundation | Open Backend (`open-silk`) | what you do not rebuild |
| Accounting trust | Open-Kế Toán | the only place that posts to the books |
| Semantic standard | Open Neuralese (draft) | how agents discover, understand, reuse, verify and evolve knowledge and capabilities | <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->
| Open-source business analysis library | Open BA (formerly Open Library) <!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA --> | what you do not rewrite or rediscover, served to agents |
| Knowledge asset | Business Silk | what you do not rediscover |
| Way in | AgentLess Skill | the simplest safe route, with or without Open Backend |

Open Neuralese is always written as two words with a capital N, names the open semantic standard (entity `open-neuralese`) and is introduced with "draft" until bizcity-platform releases v1. Never say it is native latent communication between models or an international standard. <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning --> Proper names and entity ids do not change for keywords. "Open Silk" is a search alias, not a second entity. OpenSilk is never presented as one monolithic ERP, nor as a framework that only writes accounting software.

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR -->
**Level above this table:** the BizCity ecosystem North Star (`BIZCITY-NORTH-STAR-2026-12-31`, [POSITIONING](POSITIONING.md)). Levels, never mixed: BizCity (mission and ecosystem) → Bizcity Open (the open family) → Open Backend (technical foundation) → each app. The hero below is for developer and agent surfaces; surfaces for business owners lead with owning their technology (`ecosystemStrategy.audiencePolicy`).

## 2. The message, top to bottom

| Layer | Line |
| --- | --- |
| Hero <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> | AI has intelligence. Silks give it experience. — OpenSilk, the open experience layer for AI. |
| Vision | Anyone can build and own trustworthy software with AI. |
| Category we aim for | The open-source Neuralese framework for accumulating real-world business expertise for AI-built, accounting-connected software. |
| Introduction (what exists) | An open-source framework that accumulates real-world business expertise into reusable Silks for AI-built, accounting-connected software, on an ERP core, with Open Neuralese, a draft open standard that helps AI agents find, check and reuse that experience. |
| Semantic standard | Open Neuralese is our open semantic standard for helping AI agents discover, understand, reuse, verify and evolve business knowledge and capabilities. (draft) |
| Strong point, slogan | Agent Less. Build More. |
| Silks | Real-world experience, two kinds: Business Silk (rules, decisions, exceptions) and Trust Silk (engineering lessons, failures, invariants, verification). |
| Three Less question | Why pay AI to solve the same problem twice? |
| Three Less | Less Rebuilding. Less Rewriting. Less Rediscovery. |
| Why | Correct books. Your own data. |
| Trust line | Built with AI. Connected to accounting. Designed for trust. |
| Supporting target | Start with 90% done: our design target for the reusable foundation. |

**Elevator pitch (30 seconds).** <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> AI has intelligence, but not the experience of the people who ran real business software: the exceptions, the failures, the rules an accountant settled. OpenSilk turns that experience into reusable Silks, like picking stock by earliest expiry or rejecting an unauthorized action without changing data, so any AI can inherit it instead of researching again. On top of an ERP core for accounting-connected software, that means less rebuilding, less rewriting and less rediscovery. Agent Less. Build More.

## 3. Key values and what proves them

| Value | Mechanism | Evidence needed before claiming an outcome |
| --- | --- | --- |
| Less Rebuilding | framework: identity, tenants, master data, documents, views, sync | setup time, infrastructure code written, acceptance |
| Less Rewriting | Open BA: symbol, contract, exact import | reuse trace, diff |
| Less Rediscovery | Silk Thread: rules, exceptions, decisions, source pointers | discovery tokens, correctness, rounds of follow-up |
| Dual Trust | technical checks plus ledger and business rules | technical scope, domain acceptance, reconciliation |
| Faster verification | isolated test batches, recorded runs | wall time, parity of pass / fail / skip |
| Data and technology ownership | open source, self-hosting | licence, export and restore |
| Compounding knowledge | distil, keep current, reuse | longitudinal benchmark (today: a hypothesis) |

## 4. Voice

Short, true, specific, peer to peer. One real pain, one example, one next step. No hype about agent swarms, no attacks on vendors, never "AI gets accounting 100% right".

Every piece answers: what is the problem, why Open Backend fits, what the agent no longer does, how it connects to accounting, which asset is reused, where the evidence is, how to start.

## 5. Visual identity (proposal)

| Token | Value | Use |
| --- | --- | --- |
| Thread red | `#C62828` | the thread, one accent per image |
| White | `#FFFFFF` | background |
| Ink | `#171717` | text |

- Contrast at least WCAG AA; colour is never the only sign of a state; every image has alt text.
- Few words. One idea per image. The hero shows: slogan, one introduction line, the three Less, one call to action. No badges or trust scores on the first screen.
- The thread drawing: business intent → vibe coding → business application → accounting (when money, stock or obligations move) → evidence → Business Silk → reuse. It must not read as "every app posts to a ledger".
- Banner source: [`brand/assets/red-thread-banner.svg`](../brand/assets/red-thread-banner.svg) and [the Vietnamese one](../brand/assets/red-thread-banner.vi.svg), 1200×630.

## 6. Templates

| Piece | Size | Fill in |
| --- | --- | --- |
| Open Graph / README banner | 1200×630 | slogan, introduction line, three Less, the thread |
| Social square | 1080×1080 | one pain, one sentence, one link |
| Talk slide | 1920×1080 | one claim and its source |
| Blog | — | problem → accounting consequence → one Less → steps → evidence and status → one call to action |
| Benchmark infographic | 1200×630 | task, arms, runs per arm, pass rate, median, spread, date, source commit. No infographic before there is a result |

### Business Silk asset page

One capability per page: problem and intent · rules · exceptions · process picture (only from reviewed or allow-listed data) · worked example (with consent) · source and version · evidence status · owner and contributors · reuses (declared and verified, kept apart) · dependencies · last checked · call to action. Without published content it is a card: id, summary, link.

### Contributor portfolio

Grouped by repository and owner: distinct Silk ids, domains, timeline, declared and verified reuse, evidence, source links. Author, reviewer, opener and merger stay separate roles; a merger is not an author; no combined score without a standard; a signed manifest is not independent verification.

## 7. Content status

`draft` → `reviewed` (facts and accounting checked by a named person) → `approved` (owner) → `published` (URL and date recorded). Registry: [`content/registry.json`](../content/registry.json). Publishing is a person's act; no tool in this repo posts anything.
