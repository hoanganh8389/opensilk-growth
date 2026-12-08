# README standard — status per repository

<!-- [2026-12-07 11:52 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — bảng hiện trạng đầu tiên theo docs/README-STANDARD.md -->
<!-- [2026-12-08 05:53 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chấm lại sau đợt viết lại tám mục và dọn ghi chú nội bộ (2026-12-07 → 08) -->
<!-- [2026-12-08 06:14 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — điểm audit sau khi thêm geo.json, CITATION.cff, CONTRIBUTING.md -->

Standard: [docs/README-STANDARD.md](../docs/README-STANDARD.md) · [Tiếng Việt](../docs/README-STANDARD.vi.md).
Legend: ✅ meets · ◐ partly · ✗ missing · — not applicable. Columns are the eight sections: 1 voice · 2 pain + Dual Trust · 3 numbers · 4 setup/demo · 5 pillars · 6 skills · 7 related repos · 8 contact. Column "Clean" = no internal caveats or doubt-inducing lines outside generated blocks and technical reference (CLI help, exit codes, safety notes for a local dev key).

Second pass, 2026-12-08, on `main` after the rewrite PRs and the caveat sweep (opensilk-growth #32 shortened the generated qualifiers to the target label). Audit = `automation/audit-readme/run.mjs --meta`, 0 errors everywhere; after the follow-up (geo.json, CITATION.cff, CONTRIBUTING.md, Vietnamese skill triggers) every repo scores 100 except private open-hub (97).

| Repository | Lang (README.md / other) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Clean | Audit | Next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| open-ketoan | vi / en | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| open-silk | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| open-cake | vi / en | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| open-kiot | vi / en | ✅ | ✅ | ✅ | ◐ (API skeleton) | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | runnable checkout demo when it ships |
| open-hub | vi / en | ✅ | ✅ | ✅ | ✅ | ◐ | ✅ | ✅ | ✅ | ✅ | 97 | private: not in the registry, footer + contact blocks only; no SEO workflow |
| clone-everything | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| excel-to-anything | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| screenshot-to-anything | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| vibe-to-production | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-skills | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-agent-kit | en / vi | ✅ | ✅ | ✅ | ◐ (interface planned) | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | runnable quick start when the interface ships |
| opensilk-erp-kit | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-accounting-kit | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-crm-kit | en / vi | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-benchmarks | en / vi | ✅ | ✅ | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | 100 | — |
| opensilk-growth | en / vi | ✅ | ◐ | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | 100 | internal tooling repo: section 2 stays short |

Not yet listed: the owner's other repositories (open-setup, bizcity-platform, opensilk-work, …). Add a row when their README is checked; private repos follow the same standard.
