# ADR-001 — Support invitation only on developer and IT surfaces

**English** · [Tiếng Việt](ADR-001-SUPPORT-INVITATION-DEV-SURFACES.vi.md)

<!-- [2026-12-07 10:42 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — adopts the owner's "Bizcity Open Growth Standard v1" draft (2026-12-07), narrowed to developer / IT surfaces only. -->

| | |
| --- | --- |
| Status | Accepted (owner, 2026-12-07) <!-- [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 --> |
| Date | 2026-12-07 |
| Owner | opensilk-growth (publishing). Runtime conformance belongs to bizcity-platform and to each product repo. |
| Source | Owner draft "BIZCITY OPEN GROWTH STANDARD v1.0" (2026-12-07); owner direction: "be discreet — show it only where developers and IT work: inspector, error trace, technical views". |
| Related | [GEO standard](../GEO.md) · [Distribution](../DISTRIBUTION.md) · `brand/messaging.json` · `schema/geo-manifest.schema.json` |

## 1. Context

OpenSilk products (open-ketoan, open-cake, open-kiot, open-setup, Clone Everything, the skills) are open source and grow through community support: stars, issues, specs, pull requests. The owner's draft asks every product to invite that support, voluntarily, after the user has received value.

The draft placed the invitation after the first **business** success (a demo sale on open-kiot, a sample accounting scenario on open-ketoan). The people who see that screen are shop owners, accountants and cashiers. They do not use GitHub, and an invitation there reads as an advertisement inside their work tool. The people who can act on it (developers, integrators, IT) work in other places: the CLI, health checks, inspectors, error traces, self-checks, READMEs.

Research done for the draft:

- GitRanks shows a dismissible personal note, a manual "Star on GitHub" button and an optional server-side star check. Only its UI was inspected, not its backend. Sources: [auth.config.ts](https://github.com/gitranks/gitranks-ui/blob/main/auth.config.ts), [refresh-messages.ts](https://github.com/gitranks/gitranks-ui/blob/main/components/refresh-dialogs/refresh-messages.ts), [daily-refresh route](https://github.com/gitranks/gitranks-ui/blob/main/app/api/daily-refresh/route.ts). It is a UX reference, not a compliance precedent.
- GitHub prohibits rank abuse and inauthentic, incentivized engagement: [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies). A star must never unlock code, installation, updates, support or any feature.

## 2. Decision

### 2.1 Where the invitation may appear

**Test for any surface:** would the usual person on this screen understand the word "GitHub"? If not, the invitation does not appear.

| Allowed (developer / IT) | Never |
| --- | --- |
| CLI output after a health check or setup check (`doctor`, `health`, open-setup / UAR final check), `--version`, `--help` | Customer channels: Zalo, Messenger, webchat replies |
| Inspector / debugging views (for example a webhook or binding inspector) | End-user apps: chat, inbox, ledger, POS, reports, knowledge store |
| The collapsed "technical details" part of an error | The user-facing `message` / `hint` of an error |
| The last line of a browser self-check table (`docs/tools/*selfcheck.js`) | Files and documents delivered to users (Word, Excel, PDF, exports) |
| Operator dashboards and trace views | Skill output handed to a business user, or the middle of an agent chain |
| README, CONTRIBUTING, release notes | Onboarding, sign-up, payment, any blocking dialog |

### 2.2 How it behaves

1. **One quiet line, after a technical success.** It appears after the check passes or after the trace is shown, never before the developer has what they came for.
2. **Shown once per product, dismissible, remembered locally.** Browser: `localStorage` or user meta. CLI: a file in the user's config directory. Nothing is sent to a server.
3. **Off switch.** `OPENSILK_NO_SUPPORT=1` hides it everywhere. CLIs print nothing when `CI` is set or stdout is not a TTY. It never blocks, never waits for input, never opens a browser by itself.
4. **A link, not an API.** "Star on GitHub" and "Report an issue" are plain links to the canonical upstream repository, opened in a new tab. No sign-in, no OAuth, no star check, no call to `api.github.com` from a product.
5. **No benefit, no penalty.** Starring, not starring, unstarring or dismissing changes nothing in the software: no feature, quota, support level, update or data depends on it.
6. **No telemetry.** Exposure, clicks and dismissals are not counted. Growth is measured only from public aggregates (stars, issues, PRs, traffic) as in [Distribution](../DISTRIBUTION.md).
7. **Outside the core.** The invitation is presentation code at the edge of a product. The OpenSilk runtime, the accounting kernel and UAR take no dependency on it; removing it needs no migration.
8. **Honest words.** Wording comes from `brand/messaging.json`. No invented origin story, contributors, numbers or endorsements; no "trusted by"; no star counts in the invitation; the claims policy applies.

### 2.3 Example (CLI)

```text
✔ health: 12/12 PASS · open-ketoan 1.4.2 · MIT
  Built in the open by the OpenSilk maintainers — star it or report an issue:
  https://github.com/<owner>/open-ketoan   (hide: OPENSILK_NO_SUPPORT=1)
```

`<owner>/<repo>` is the canonical upstream from `registry/repositories.json`; forks keep pointing to the upstream and may add their own line below it.

### 2.3a Star target (amendment, owner 2026-12-07) <!-- [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 -->

Every star invitation, in every repo and on every surface, points to **open-silk** (`brand/messaging.json › support.starRepo`): one place to show support for the whole OpenSilk family. "Report an issue" stays on the repo the reader is in, because the issue belongs there. In `docs/geo.json › support.repository` both the open-silk slug and the canonical upstream are accepted.

### 2.4 Where the data lives (no new registry)

- Wording (VI + EN, short and long form): a `support` section in `brand/messaging.json`.
- Per-repo facts: an optional `support` object in `docs/geo.json`, added to `schema/geo-manifest.schema.json`: `{ "repository": "<owner>/<repo>", "surfaces": ["cli", "inspector", "error_details", "selfcheck"], "issues_url": "…", "contributing": "CONTRIBUTING.md" }`. Allowed `surfaces` values are only the developer / IT surfaces of §2.1.
- The draft's separate `growth.yaml` is **not** adopted: it would duplicate `docs/geo.json` and the registry.

## 3. Deferred (not in this decision)

Sign-in with GitHub, server-side star verification, a "developer workspace" and supporter acknowledgements (draft GROW-004, §6 and the hosted-service rows of §5) need an identity service, token storage, a privacy notice and their own review. They come back only as a separate ADR, with evidence that the plain link is not enough. If they come back, the rules of the draft stand: read-only `Starring: read` permission, never `PUT`/`DELETE` on starring endpoints, verification only on explicit request, and the hosted service outcome identical with or without a star.

## 4. Conformance (added to `npm run audit`)

The audit may check, and only check, publishing facts:

- `docs/geo.json › support.repository` matches the canonical upstream in the registry;
- `support.surfaces` contains only allowed developer / IT surfaces;
- the repo documents the off switch (`OPENSILK_NO_SUPPORT`) where it ships an invitation.

The audit never reads anyone's stars and never makes a star a release condition.

## 5. Rollout (four steps)

1. **Contract** — done 2026-12-07 (PR #16). This ADR, the `support` section in `brand/messaging.json`, the `support` object in the GEO schema, the audit check (opensilk-growth).
2. **Pilot on one CLI** — the final line of one product's `doctor` / health command; evidence: output with and without `OPENSILK_NO_SUPPORT`, output under `CI=1` (empty).
3. **Extend to inspectors and self-checks** — inspector footer, last row of self-check tables, collapsed "technical details" of errors; evidence: screenshots, and a list of the end-user surfaces checked to carry nothing.
4. **Record** — the product repos declare `support` in `docs/geo.json`; the audit passes; this ADR moves to Accepted with links to the evidence.

## 6. Consequences

- Business users never see a growth message; the invitation reaches the people who can star, file an issue or contribute.
- Reach is smaller than an invitation in every app. That is accepted: one honest line in the right place is worth more than a prompt the wrong reader dismisses.
- No GitHub policy risk, no new service, no personal data, nothing to remove from the core later.
