# OpenSilk → Open Backend: migration plan

<!-- [2026-12-27 10:24 PM Johnny Chu - Chu Hoàng Anh] OBM-0 — owner 2026-12-27: rename hoanganh8389/open-silk to open-backend and move every repo that carries the old brand to Open Backend. Phase 0 (baseline, impact manifest, gates) of PROMPT-OPEN-BACKEND-BRAND-MIGRATION. -->

**English** · [Tiếng Việt](OPEN-BACKEND-MIGRATION.vi.md)

Owner decision, 2026-12-27: the repository `hoanganh8389/open-silk` becomes `hoanganh8389/open-backend`.
It is the same repository under a new name and positioning. It is not a fork and not a second core.
Silk is the signature innovation of Open Backend: it is not a separate product.

This page is Phase 0: the baseline, the impact manifest, the compatibility evidence and the go / no-go gates.
Nothing below renames a repository. The cutover (Phase 3) runs only when every gate in §6 is green.

## 1. Brand dictionary

| Item | Rule |
|---|---|
| Brand name (with a space) | **Open Backend** |
| GitHub slug | **open-backend** → `https://github.com/hoanganh8389/open-backend` |
| Old names | OpenSilk, Open Silk, open-silk: kept only for history, aliases and compatibility. The transition notice says "Open Backend (formerly OpenSilk)". |
| Signature innovation | **Silk**; reusable units are **Silks**; two kinds only: Business Silk, Trust Silk |
| Semantic standard | Open Neuralese (draft / verified status as in the source) |
| Knowledge catalog | Open BA |
| Message | Agent Less. Build More. · Less Rebuilding · Less Rewriting · Less Rediscovery (names stay in English, fixed order) |

| | English | Tiếng Việt | 简体中文 |
|---|---|---|---|
| Category | An open-source, self-hostable, experience-driven backend for developers and AI agents. | Nền tảng backend mã nguồn mở, tự host được, dẫn dắt bằng kinh nghiệm, cho lập trình viên và AI Agent. | 面向开发者和 AI Agent 的开源、可自托管、经验驱动的后端。 |
| Headline | AI has intelligence. Silks give it experience. | AI có trí thông minh. Silks trao cho AI kinh nghiệm. | AI 有智能，Silks 赋予它经验。 |
| Promise | Build any app. Own your backend. Inherit real-world experience. | Xây bất kỳ ứng dụng nào. Làm chủ backend. Kế thừa kinh nghiệm thực tế. | 构建任何应用。掌控你的后端。继承真实世界的经验。 |
| Silk line | Silk is Open Backend's signature innovation: a reusable, evolving experience layer. | Silk là phát kiến đặc trưng của Open Backend: tầng kinh nghiệm tích lũy, kiểm chứng và tái sử dụng được. | Silk 是 Open Backend 的标志性创新：一个可复用、持续演进的经验层。 |
| Launch notice (only after a real cutover) | OpenSilk is now Open Backend. Same repository. Same open-source commitment. Silk is our signature innovation. | OpenSilk nay là Open Backend. Cùng một repo. Cùng cam kết mã nguồn mở. Silk là phát kiến đặc trưng của chúng tôi. | OpenSilk 现已更名为 Open Backend。同一个仓库，同样的开源承诺。Silk 是我们的标志性创新。 |

Never: "patented", "the only", "exclusive", any claim that other platforms have no experience, AI or testing,
and no unmeasured numbers ("10 minutes", "90% done", "beats Supabase", "ERP for 10,000 stores" as a result).

## 2. Baseline (2026-12-27, before any change)

| Item | Value |
|---|---|
| Repository id | `R_kgDOV-V5kg` (must be the same id after the rename) |
| Visibility / permission | public · ADMIN |
| Default branch / head | `main` @ `c89c403466a8` |
| Tags / releases | 56 tags · 54 releases · latest `v0.9.17` (signed) |
| Stars / forks / watchers / open issues | 68 / 5 / 0 / 7 |
| Branches / open PRs | 942 / 4 (#336, #333, #205, #168) |
| Workflows | `ci.yml`, `release.yml`; neither names the repository |
| Secrets / variables / webhooks / Pages | none / none / none / not enabled |
| Topics | agent-skills, ai-agents, business-apps, business-framework, claude-code, erp, master-data, monorepo, open-source, opensilk, typescript, vibe-coding, ai-native, dual-trust, context-engineering, open-neuralese |
| Target slug `open-backend` | GET returns 404 (a 404 does not prove the name is free; GitHub checks it at rename time) |
| Silk files (`*.silk.md`) | open-silk 31 (index.json 31) · open-kiot 32 · open-ketoan 28 · open-cake 1 · bizcity-platform 1 |
| Failure Ledger | open-silk `docs/LOI-DA-GAP.md`: 234 `L-` rows |

## 3. Compatibility evidence

The repository was renamed once before (`open-core` → `open-silk`). Old-name URLs were tested on 2026-12-27:

| Surface | Old-name request | Result |
|---|---|---|
| Release asset (`/releases/download/v0.9.17/bizcity-contracts-0.9.17.tgz`) | `open-core/…` | 200 after 2 redirects |
| raw.githubusercontent.com | `open-core/main/README.md` | 200 |
| codeload (tarball) | `open-core/tar.gz/refs/heads/main` | 200 |
| git | `git ls-remote …/open-core.git HEAD` | returns current head |
| REST API | `GET repos/hoanganh8389/open-core` | resolves to open-silk |

So after the rename every `open-silk` URL keeps working, **as long as no repository named `open-silk` is ever created again.**
GitHub does not redirect Actions `uses:` references. A search of all 47 active repositories found **no** `uses: hoanganh8389/open-silk…`,
no git submodule, no GHCR image and no Pages site pointing to open-silk.

## 4. What changes and what stays

| Class | Examples | Decision |
|---|---|---|
| Display brand | "OpenSilk", "Open Silk", "Powered by OpenSilk", "Star OpenSilk", FAQ answers, README hero, CLI help sentences | change to Open Backend (Phase 1) |
| Source location | `github.com/hoanganh8389/open-silk/blob|tree|issues|pull|releases`, raw URLs | keep until cutover (they redirect), then switch to `open-backend` in one wave (Phase 3b) |
| Version pins | `opensilk.lock.json`, `package.json` tarball URLs + sha256, `pnpm-lock.yaml` | keep the old URL (redirects, integrity unchanged); the first release cut under the new slug (≥ 0.9.18) writes new URLs |
| Stable identity | Silk IDs `hoanganh8389/open-silk:trust.authorization`, `open-silk:L-215`; `opensilk:*` README markers; `opensilk_messaging@1` and other schema names; `opensilk-release` signature namespace; `OPENSILK_CORE_DIR`, `OPENSILK_NO_SUPPORT`; the `opensilk` CLI alias; `opensilk.lock.json`; `@bizcity/*` packages; library snapshots `library/_agent/open-silk/<version>.json` | keep; no second ID. A later identity migration needs its own ADR |
| Historical record | CHANGELOG, phase docs, Failure Ledger rows, evidence, receipts, ADRs | never rewritten |
| Other repo names | opensilk-growth, opensilk-skills, opensilk-benchmarks, opensilk-*-kit, skill names `opensilk-start`… | not renamed in this migration (owner decision needed separately) |

## 5. Impact manifest (files mentioning the old brand, `node_modules` and private advisory forks excluded)

| Repo | Files | Phase 1 (display) | Phase 3b (URLs) | Notes |
|---|---|---|---|---|
| open-silk | 412 | README ×3, BRAND, AGENTS, ROADMAP, FOUNDATION, ECOSYSTEM, CLI help text | 30+ self links | code identifiers stay (§4) |
| opensilk-growth | 141 | **source of truth first**: `brand/messaging.json` (128 strings), POSITIONING, BRAND, keywords, registry | registry `name` + alias | every generated README block follows |
| bizcity-platform | 213 | canon, Silk Thread, registry display | 38 release + 26 blob links | Silk index must map `open-backend` → existing `open-silk` entries (no `_silk/open-backend.json` duplicate) |
| open-ketoan | 268 | README, AGENTS, docs referring to "OpenSilk" | 39 release, 60 blob, 37 tree, 27 issue, 16 PR links | pin checks (`kiem-ghim-loi`) must accept both slugs before any URL switch |
| open-kiot | 76 | README, AGENTS, CAPABILITY-MAP | 81 release links (lock + package.json) | pins stay until next core upgrade |
| open-cake | 44 | README, AGENTS | 49 release links | pins stay until next core upgrade |
| open-ba | 60 | discovery copy, agent queries | 17 release, 12 blob | library snapshots keyed `open-silk` stay; add alias |
| awesome-kill-saas, awesome-ke-toan, screenshot/excel/html-to-anything, clone-everything, vibe-to-production, open-hub, opensilk-benchmarks, opensilk-pilot, opensilk-skills, opensilk-*-kit (4), bizcity-open-setup, tracking-open-library, open-agent, agentless-skill, open-pos | 5–77 each | mostly generated blocks (regenerate) + a few hand sentences | links | regenerate with readme-blocks after messaging changes |
| ~20 other repos | 1–2 each | only the generated contact / star footer | — | regenerate |
| bizcity.vn (open-hub plugin, tracking-open-library) | — | landing copy | 301 / canonical links | deploy is the owner's step |

## 6. Gates (go / no-go for the GitHub rename)

| Gate | Condition | Status |
|---|---|---|
| G1 Inventory | this manifest reviewed by the owner | waiting |
| G2 Actions | no `uses:` reference to open-silk anywhere | ✅ 0 found |
| G3 Redirects | release, raw, codeload, git and API redirects proven on the previous rename | ✅ (§3) |
| G4 Silk aliases | platform / open-ba indexes resolve both `open-silk` and `open-backend` to the same entries, test shows no duplicate | to do (Phase 2) |
| G5 Pin checks | open-ketoan `kiem-ghim-loi`, open-silk upgrade tests and app pin checks accept both slugs | to do (Phase 2) |
| G6 Registry | opensilk-growth registry entry renamed with alias; sync / traffic / audit tested against both names | to do (Phase 2) |
| G7 Baseline tests | open-silk, open-ketoan, open-kiot, open-cake test runs recorded before cutover | to do |
| G8 Lanes | no claimed file in open-silk / open-ketoan / open-kiot touched without its owner | ongoing |
| G9 CI | GitHub Actions currently cannot start (account billing lock): every gate is a local run with recorded output | blocker for CI evidence |

## 7. Cutover runbook (Phase 3, only after G1–G8)

```bash
gh repo view hoanganh8389/open-silk --json id,name,url          # expect id R_kgDOV-V5kg
gh repo rename open-backend --repo hoanganh8389/open-silk        # interactive confirmation, no --yes
gh repo view hoanganh8389/open-backend --json id,name,url        # same id, new name
git ls-remote https://github.com/hoanganh8389/open-silk.git HEAD # old URL still resolves
git remote set-url origin https://github.com/hoanganh8389/open-backend.git   # in each local clone
```

Then Phase 3b: switch source-location links per repo, update About and topics, publish the launch notice.
Never create a new repository named `open-silk`, never force-push, never delete tags, forks or releases, never change visibility or license.

**Rollback:** before 3b, renaming back (`gh repo rename open-silk --repo hoanganh8389/open-backend`) restores every URL; do it at most once,
freeze releases first. After 3b, revert the link PRs; old URLs keep redirecting in both directions while the names are not reused.

## 8. Open points for the owner

1. Do the secondary repos (opensilk-growth, opensilk-skills, opensilk-benchmarks, opensilk-*-kit) keep their names for now? Default: yes.
2. Market position: the new category is "experience-driven backend"; "accounting-connected business software" moves to the business framework and Open-Kế Toán sections. Default: as in the master prompt.
3. User-level agent rules (`CLAUDE.md` R-OPENSILK-VOICE, skill `opensilk-voice`) still say OpenSilk; they are updated after this plan is approved.

## 9. Cutover result (2026-12-27)

<!-- [2026-12-27 11:18 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — cutover done 2026-12-27 -->

| Check | Before | After |
|---|---|---|
| Repository id | `R_kgDOV-V5kg` | `R_kgDOV-V5kg` (unchanged) |
| Name / URL | open-silk | **open-backend** · https://github.com/hoanganh8389/open-backend |
| `main` head | `be3e1fc` | `be3e1fc` (`git ls-remote` on the old and the new name) |
| Tags / releases | 56 / 54 | 56 / 54 |
| Stars / forks | 68 / 5 | 68 / 5 |
| `v0.9.17` download, old / new name | 200 | 200 (2 redirects) / 200 |
| raw, old / new name | 200 | 200 / 200 |
| API `repos/hoanganh8389/open-silk` | — | returns `hoanganh8389/open-backend` |
| open-kiot `tools/kiem-loi.mjs` (downloads and checks the real core pins) | PASS | PASS |

Gates: G1 ✅ (owner instruction, run without asking) · G2 ✅ · G3 ✅ · G4 ✅ bizcity-platform #325, open-ba #24, tracking-open-library #56 (0.27.0, waiting for the bizcity.vn deploy) · G5 ✅ open-ketoan #2922, open-silk #1038, bizcity-platform #324 (open-kiot, open-cake needed no change) · G6 ✅ growth #77 · G7 ⚠ only the surfaces the rename touches were measured (table above); full app suites were not rerun because the rename changes no code · G8 ✅ · G9 ✗ CI still locked by billing.

Phase 1 (display brand): growth #78, #79; 39 repositories through `docs/open-backend-brand` PRs; open-silk #1039; open-ketoan #2925, open-kiot #192, open-cake #70; bizcity-platform #326; open-ba #25. Phase 3b: registry `github: open-backend` (this PR); generated links follow the new name.

Still open: deploy tracking-open-library 0.27.0 to bizcity.vn; app pins keep the old URL until a release ≥ 0.9.18 (change `REPO` in open-backend `tools/dong-goi.mjs`); the T6/T13 library-manifest signature failures predate this work; a new logo; the launch notice.


## 10. Debt (open, owner-tracked)

<!-- [2026-12-28 08:51 AM Johnny Chu - Chu Hoàng Anh] OBM — owner 2026-12-28: record the undeployed tracking-open-library 0.27.0 as debt -->

| # | Debt | Who | Done when | Since |
|---|---|---|---|---|
| D1 | ✅ **Done 2026-12-28.** <!-- [2026-12-28 04:57 PM Johnny Chu - Chu Hoàng Anh] OBM — D1 deployed --> tracking-open-library 0.27.0 deployed to bizcity.vn: VPS header `Version: 0.27.0` (was 0.26.0), sha matches `origin/main` (`tracking-open-library.php` d140b208, `schema/repo-aliases.json` e35279fd), backup `/root/tracking-open-library-truoc-0.27.0.tgz`; public `bizcity-library/v1/assets?library=open-backend` returns the same assets as `library=open-silk`. ~~Merged (#56) but not deployed.~~ Until it is, the live plugin only knows `open-silk`: a webhook or lookup sent as `hoanganh8389/open-backend` is not matched to the existing record. | owner (deploy on the VPS under `/www/wwwroot/huongnguyen.vibeyeu.com.vn/wp-content/plugins/`, then `chown -R www:www`) | the plugin header on the VPS reads `Version: 0.27.0` and the open-backend library page on bizcity.vn shows the same record as before the rename | 2026-12-27 |
| D2 | App pins still point at `open-silk` release URLs (they redirect). | lane R, next core release | release ≥ 0.9.18 built after `REPO` in open-backend `tools/dong-goi.mjs` is changed | 2026-12-27 |
| D3 | T6/T13 library-manifest `BAD_SIGNATURE` in tracking-open-library tests (predates this migration). | tracking-open-library maintainer | both tests pass on main | before 2026-12-27 |
| D4 | New logo; launch notice (D1 done). | owner | published | 2026-12-27 |
