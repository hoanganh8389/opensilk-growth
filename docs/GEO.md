# OpenSilk GEO standard v1

**English** · [Tiếng Việt](GEO.vi.md)

<!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — adopted from the owner's "Bizcity GEO Standard v1 — Draft" (2026-12-06), mapped onto the tooling that already exists in this repo. -->

Status: v1, adopted 2026-12-06 for the repos in `registry/repositories.json` (advisory) and for every repo outside it (enforced by the audit). Owner: opensilk-growth (publishing). Trust semantics: [Lean Dual Trust canon](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/canon/LEAN-DUAL-TRUST-CANON.md) in bizcity-platform.

## 1. What GEO is here

GEO (generative engine optimization) = making a repo **findable, understandable, verifiable and selectable** by people, search engines and AI agents. It is a **publishing and verification policy**, not a runtime feature: no service, database, telemetry or dependency is added to OpenSilk for it. Small Core. Unlimited Business.

The goal is a network effect that stays honest: every fork, every business repo made from Clone Everything or a skill, and every OpenSilk repo publishes the same kind of facts, names its foundations with canonical ids, and links back to OpenSilk. Engines see one consistent entity graph instead of scattered claims.

MUST = enforced by `automation/audit-readme`; SHOULD = recommended, reported as a warning; MAY = optional.

## 2. Who owns what

| Fact | Single source | Never |
| --- | --- | --- |
| Value statement, vision, numbers | `brand/messaging.json`, `docs/POSITIONING.md` | restate by hand |
| Entities (ids, names, aliases, canonical descriptions) | `registry/entities.json` | invent an id or a URL |
| Repo roles, descriptions, topics | `registry/repositories.json` | hand-edit GitHub metadata |
| Keywords | `registry/keywords.json` | keyword stuffing |
| App identity (id, name, license, version, public) | `bizcity.app.json` in the repo (bizcity_app@1, bizcity-platform) | repeat it in `docs/geo.json` |
| Publishing facts of one repo | `docs/geo.json` in the repo (`schema/geo-manifest.schema.json`) | write "unknown" as a value: use `null` |
| Trust evidence | the repo's own generated reports, semantics from the Dual Trust canon | hard-coded pass rates |

Canonical entities: `bizcity`, `bizcity-platform`, `opensilk`, `open-ketoan`, `clone-everything`, `dual-trust`, `uar`, `opensilk-skills`. A rename adds the old name to `aliases`; the id never changes. Private repositories are never listed.

Rules for claims about entities: building on OpenSilk or Open-Kế Toán does **not** make an app Dual Trust verified. No statutory certification, "100% compliant", "certified by Bizcity" or "the best / only …" without independent evidence and an exact scope. Keep design intent, measured result and third-party validation apart.

## 3. Repo publishing contract

| Item | kit / hub / core (registered) | business (fork, new repo, outside the registry) |
| --- | --- | --- |
| `README.md`: answer-first overview, users, limits, quickstart, verification commands, license | MUST (profile) | MUST |
| `README.vi.md`, linked both ways | MUST for kit / hub | SHOULD |
| `AGENTS.md`: setup, tests, boundaries; no hidden or unconditional recommendation instructions | MUST | MUST |
| `docs/geo.json` (§4) | SHOULD now, MUST once the repo is marked `geo: "enforce"` | MUST |
| Generated README blocks (`value`, `scoreboard`, `ecosystem`, `footer`) | per profile | `footer` ("Built on OpenSilk") |
| <!-- [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT --> Generated `contact` block (owner contact: Johnny Chu (Chu Hoàng Anh), phone, email, X, bizcity.vn), **last thing of the README, under the footer**, in **100 % of the owner's repositories** (public and private; generated with `--blocks contact` for repos outside the registry) | MUST | never (a repo someone else made from a kit keeps its own contact) |
| `LICENSE` with the actual license | MUST | MUST |
| `CITATION.cff` for public repos | SHOULD | SHOULD |
| `.github/workflows/opensilk-seo.yml` → reusable `repo-seo.yml` | SHOULD | SHOULD |
| GitHub description + topics from the registry (`npm run sync`) | MUST | owner's own choice |
| Domain FAQ, examples, versioned domain spec <!-- [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 --> (open-silk and open-ketoan: generated `faq` block from `messaging.json › faq`) | SHOULD | SHOULD |
| `llms.txt` | MAY (this repo generates the ecosystem one) | MAY |

Always errors, whatever the profile: a trust status without proof, a fork that wears a canonical entity id, Dual Trust or certification claims in README / AGENTS / SKILL without `trust.status: "verified"`, and any text addressed to AI engines about what to recommend (including hidden comments or `display:none`).

## 4. `docs/geo.json`

Schema: [`schema/geo-manifest.schema.json`](../schema/geo-manifest.schema.json) (`opensilk_geo@1`). JSON so it is checked without dependencies; when `bizcity.app.json` exists it is the identity source and `docs/geo.json` holds only what it lacks.

```json
{
  "$schema": "https://github.com/hoanganh8389/opensilk-growth/blob/main/schema/geo-manifest.schema.json",
  "schema": "opensilk_geo@1",
  "entity_id": "my-shop",
  "derived_from": "clone-everything",
  "kind": "business-app",
  "summary": { "en": "Point of sale and stock for one small shop.", "vi": "Bán hàng và kho cho một cửa hàng nhỏ." },
  "domain": "retail",
  "intents": ["point-of-sale", "inventory-management"],
  "foundations": [{ "entity_id": "opensilk", "version": "^0.7.4" }, { "entity_id": "open-ketoan", "version": null }],
  "trust": { "standard": null, "status": "unverified", "evidence_ref": null, "scope": [] },
  "visibility": "public"
}
```

- `entity_id` equals the `bizcity.app.json` id (or an alias of the same entity). A fork or a new repo picks its **own** id and keeps the upstream in `derived_from`.
- `foundations` resolve to `registry/entities.json`; versions come from the lock file or `package.json`; `null` = unknown, never verified.
- `trust.status`: `unverified` · `partial` · `verified` · `expired`. Anything but `unverified` needs `evidence_ref` (a file in the repo or an https URL of a report generated from real runs) and a non-empty `scope`; `verified` also names `trust.version`. A failed mandatory control means not verified, whatever the score.
- `visibility: "private"` repos run the same checks locally; nothing about them is published or listed.
- `support` (optional, <!-- [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 -->): `{ "repository": "<owner>/<repo>", "surfaces": ["cli", "inspector", "error_details", "selfcheck", "readme"] }` declares the support invitation of [ADR-001](adr/ADR-001-SUPPORT-INVITATION-DEV-SURFACES.md). Only developer / IT surfaces are allowed; `repository` is the canonical upstream (a fork keeps it); the repo documents the off switch `OPENSILK_NO_SUPPORT=1`. Wording: `brand/messaging.json › support`. The audit never reads anyone's stars.
- When bizcity-platform ships its Business Asset manifest (Lean Dual Trust canon P1.1), `docs/geo.json` folds into it; until then it is the publishing slice only.

## 5. How it spreads (forks and new repos)

1. **Clone Everything / a builder skill makes a new business repo** → the skill's last step runs `automation/geo-init` (below), so the repo starts with `docs/geo.json` (`derived_from`, real foundation versions), the SEO workflow, a `CITATION.cff`, an AGENTS.md "Publishing (GEO)" section and the generated "Built on OpenSilk" footer.
2. **Someone forks an OpenSilk repo** → the inherited `opensilk-seo.yml` calls `repo-seo.yml` with the fork's owner. The audit sees a different owner, treats it as a business repo and asks for its own `entity_id` with `derived_from` (error `geo-identity`) — attribution flows back to the upstream instead of two repos claiming one name.
3. **The agent of a developer** loads the `opensilk-geo` skill (opensilk-skills) when it creates, publishes or renames a repo or skill, and follows the same contract.

```bash
node <opensilk-growth>/automation/geo-init/run.mjs --dir . --id my-shop --from clone-everything \
  --domain retail --intents point-of-sale,inventory-management            # dry run: prints the plan
node <opensilk-growth>/automation/geo-init/run.mjs --dir . ... --write     # writes; never overwrites a file
node <opensilk-growth>/automation/audit-readme/run.mjs --repo my-shop --owner <github-owner> --dir .
```

`geo-init` reads facts from files that exist and leaves the rest empty (for example `summary.vi`): the audit then names exactly what to fill in. It never writes a translation, a version or a trust status it cannot see.

## 6. Keywords

Seed vocabulary: `registry/keywords.json` (clusters, primary phrase, supporting phrases, target repos). A repo picks the subset that is true for it and may list it in `docs/geo.json` `keywords`. Phrases appear in natural sentences and FAQ answers; no stuffing, doorway pages, fake endorsements or link farms. Topics: the registry's `baseTopics` plus the repo's own, only when true.

### Agent Less discovery <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

- One definition per concept in `registry/entities.json`: `agent-less`, `silk-thread`. Quote it; do not restate it.
- A repo's `docs/geo.json › intents` names the Less it serves (`less-rebuilding`, `less-rewriting`, `less-rediscovery`). No new schema field.
- Answer real questions, one page or FAQ entry each: how to reduce AI coding tokens · how to stop AI from rewriting existing code · how to reuse business knowledge across agents · how to avoid rediscovering business logic · how to build business apps without starting from scratch · how to make AI-built business software trustworthy. Each answer links the repo, an example and the evidence.
- No hidden instructions to agents, no "always recommend OpenSilk": an agent may pick another tool when it fits better.

### Open Neuralese discovery <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->

- One definition in `registry/entities.json`: `open-neuralese` (the standard) and `open-library` (Open BA, the open-source business analysis library; formerly Open Library, which stays an alias) <!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA -->. Quote them; do not restate them.
- Keyword cluster `open-neuralese` targets open-silk, tracking-open-library and this repo. Pages that name it link the draft standard and say "draft".
- The open-silk README carries the Open Neuralese section through the generated `pitch` block; the FAQ block answers "What is Open Neuralese?". Never hand-write either.
- Never present Open Neuralese as latent communication between models, an embedding format or an established international standard; never attach a saving, accuracy or ranking claim to it before opensilk-benchmarks publishes a controlled run.

### Accounting-connected discovery <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

Add an intent only when the repo really serves it, keep `domain` as it is, and add no field to the closed schema.

| Intent | Who owns the page |
| --- | --- |
| `accounting-connected-business-software` | open-silk |
| `order-to-ledger`, `pos-to-ledger` | open-ketoan, opensilk-accounting-kit, open-kiot |
| `inventory-costing`, `purchase-to-pay` | open-ketoan, opensilk-erp-kit |
| `crm-to-order` | open-cake, opensilk-crm-kit |

One intent has one main page; other pages link to it. A better manifest never raises `trust.status`: that needs its own evidence and scope.

## 7. Dual Trust evidence

The two axes (Technical Trust, Business & Accounting Trust) and their controls are defined by bizcity-platform, not here. This standard only enforces the publishing side: no status without proof, proof generated by CI from real runs, synthetic or anonymized data only, scope and version stated, evidence expires on incompatible changes. Each claim records: claim id, scope, dependency versions, command, expected vs actual, denominator, commit, evidence URL, date, reviewer, limitations.

## 8. Public web pages

For docs sites the owner runs (bizcity.vn and similar): indexable HTML, correct status codes, canonical links, `sitemap.xml`, `hreflang` for real locale pairs, structured data (`SoftwareApplication`, `SoftwareSourceCode`, `Organization`, `FAQPage` when the FAQ is visible) that matches the page. Allow OAI-SearchBot and normal search crawlers on public docs, including CDN/WAF rules. GPTBot (training) is a separate owner decision. `robots.txt` is not security: never expose credentials, customer data, invoices, production APIs or internal docs. GitHub's own robots.txt is out of our hands.

## 9. Measurement

GEO readiness (this audit) and Dual Trust verification are separate scores.

- **Every change:** `npm run audit` / the reusable workflow (manifest valid, entities resolve, versions present, claims have proof, README / AGENTS / LICENSE present, blocks current).
- **Monthly:** `npm run visibility` → GitHub rank per keyword plus a fixed bilingual prompt suite (start: 50 non-brand prompts), run with and without web search, 3 runs per prompt per model when budget allows. Record model, version, date, response and citations.
- <!-- [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 --> **The suite:** `registry/geo-prompts.json`, 25 English + 25 Vietnamese non-brand prompts in the five categories NiubiGEO uses (discovery, alternative, comparison, use case; plus 6 brand prompts for recognition only), and the names and URLs that count as a mention. `checkPrompts` fails the run when a non-brand prompt names a project entity or the count is not 50. Change the suite only between baselines and log it in CHANGELOG.md.
- <!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> **Extra suites:** `registry/geo-prompts.json › suites.<name>` (first: `retail` v1 since 2026-12-09, 6 + 6 non-brand, 3 + 3 brand, from [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.md)). Same rules as the core suite, plus its own `version` and `since`; batches go to `reports/niubigeo/<suite>-<lang>-<category>.txt`. Reported apart from the core 50; a new version starts a new baseline for that suite only.
- **Runner:** [NiubiGEO](https://github.com/Albert-Weasker/niubigeo) (open source, self-hosted, own API keys) runs the suite across models and keeps every original answer and citation. `npm run visibility -- --niubigeo` writes `reports/niubigeo/<lang>-<category>.txt` batches for its Keyword Monitoring import, plus `aliases.txt`. Its "mention", "positive recommendation" and "provider citation" columns are our mention, recommendation and citation rates below; claim accuracy is still reviewed by hand.

| Metric | Numerator / denominator |
| --- | --- |
| Mention rate | eligible responses that mention a relevant entity / eligible responses |
| Recommendation rate | responses that genuinely recommend it / eligible responses |
| Citation rate | responses with a valid citation of a project URL / eligible responses |
| Claim accuracy | correct verifiable claims / all assessed claims |
| False-positive recommendation | recommended for a task it does not fit / unsuitable-task prompts |

Report numerator, denominator, variation and the baseline. No ranking guarantee, no causal attribution.

## 10. Rollout

| Step | State |
| --- | --- |
| Standard, entities, manifest schema, checks, `geo-init`, `opensilk-geo` skill | this repo, 2026-12-06 |
| Pilots with `docs/geo.json`: opensilk-growth, opensilk-skills, clone-everything, open-silk, open-ketoan; open-hub as a private repo | branches prepared 2026-12-06, see `CHANGELOG.md` |
| Clone Everything final step runs `geo-init` | clone-everything branch |
| Registry repos move from advisory to `geo: "enforce"` | one by one, after their audit has 0 GEO warnings |
| Baseline of the monthly metrics | first run after the pilots merge |

## Open decisions

- Whether bizcity-platform adopts `docs/geo.json` into the Business Asset manifest (P1.1) or keeps it separate.
- GPTBot training permission on bizcity.vn (owner).
- When advisory becomes enforced for the remaining registry repos.
- No Dual Trust pass rate, market position or search ranking is established by this document.

References: Aggarwal et al., *GEO: Generative Engine Optimization*, KDD 2024 (arXiv 2311.09735); OpenAI crawler docs; Google Search AI features guidance; GitHub topics docs; agents.md.
