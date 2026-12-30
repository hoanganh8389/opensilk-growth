# User Journey Scoreboard of bizcity.vn

[Tiếng Việt, full version with prompts](user-journey.vi.md) · data: [user-journey.json](user-journey.json) · source: `registry/user-journey.json`

Turn bizcity.vn from a site that presents an open-source ecosystem into a place where anyone can learn, try, build and own their business software with AI.

**48 / 100** on 2026-12-30 (estimate in the brief: 51; first measurement: 44; release at 95 with every gate passed). Scored criteria: 20 of 20; checked with real users: 0. Open gates: G3, G4, G6.

This score measures how far a visitor can go alone. It is not a technical, Trust or adoption score and is never added to one.

## Criteria

| Id | Criterion | Estimate | Now | How it was checked | Evidence |
| --- | --- | --- | --- | --- | --- |
| U01 | Understands the positioning | 3 | 3 | page review | [/](https://bizcity.vn/) |
| U02 | Finds the right solution | 4 | 4 | measured on site | [2026-12-30-after-2.21.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-after-2.21.0.json) |
| U03 | Knows the features and which version is usable | 3 | 3 | measured on site | [2026-12-30-after-2.21.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-after-2.21.0.json) |
| U04 | Opens and tries a demo | 2 | 2 | measured on site | [/demo-ke-toan/](https://bizcity.vn/demo-ke-toan/), [2026-12-30-after-2.22.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-after-2.22.0.json) |
| U05 | Installs a repo alone | 3 | 3 | page review | [/tu-cai-dat/](https://bizcity.vn/tu-cai-dat/) |
| U06 | First result | 2 | 1 | page review | [/nghiep-vu/ke-toan/bat-dau/](https://bizcity.vn/nghiep-vu/ke-toan/bat-dau/) |
| U07 | Learns to use it | 2 | 2 | measured on site | [2026-12-30-baseline.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-baseline.json) |
| U08 | Looks up business rules in Open BA | 3 | 3 | page review | [/open-ba/](https://bizcity.vn/open-ba/) |
| U09 | Finds case studies | 3 | 3 | page review | [/tinh-huong/](https://bizcity.vn/tinh-huong/) |
| U10 | Independent sandbox | 2 | 1 | page review | [/tu-cai-dat/](https://bizcity.vn/tu-cai-dat/) |
| U11 | Tests and acceptance | 2 | 2 | page review | [/tinh-huong/chot-ca-lech-tien-ket/](https://bizcity.vn/tinh-huong/chot-ca-lech-tien-ket/) |
| U12 | Chooses an AI skill | 3 | 3 | page review | [/open-backend/](https://bizcity.vn/open-backend/) |
| U13 | Copies a prompt that runs | 2 | 2 | page review | [/vibe-anything/](https://bizcity.vn/vibe-anything/) |
| U14 | Chooses a module | 3 | 2 | page review | [/open-backend/](https://bizcity.vn/open-backend/) |
| U15 | Requests an addition | 2 | 2 | page review | [/lien-he/](https://bizcity.vn/lien-he/) |
| U16 | Integrates and extends | 2 | 2 | page review | [/developers/](https://bizcity.vn/developers/) |
| U17 | Runs it for real | 2 | 2 | page review | [/chuyen-doi/](https://bizcity.vn/chuyen-doi/) |
| U18 | Trust and clear cost | 3 | 3 | page review | [/bang-gia/](https://bizcity.vn/bang-gia/) |
| U19 | Advice and support | 3 | 3 | page review | [/lien-he/](https://bizcity.vn/lien-he/) |
| U20 | Consistent language and journey | 2 | 2 | measured on site | [2026-12-30-baseline.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-baseline.json) |

## By role

| Role | Points | % | Criteria |
| --- | --- | --- | --- |
| Marketing | 15/25 | 60 | U01, U02, U03, U08, U20 |
| Business analyst | 13/25 | 52 | U03, U07, U08, U09, U14 |
| Sales | 12/25 | 48 | U03, U04, U06, U18, U19 |
| New user | 21/45 | 47 | U01, U02, U04, U05, U06, U07, U09, U10, U11 |
| CEO | 12/25 | 48 | U03, U16, U17, U18, U20 |
| Vibe coder | 15/35 | 43 | U05, U10, U11, U12, U13, U15, U16 |

## By product

Points cover verified journeys only.

| Product | Points | Verified journeys | Estimate /45 |
| --- | --- | --- | --- |
| Open Kế Toán | 16/25 | 5/9 | 26 |
| Open Kiot | 11/25 | 5/9 | 20 |
| Open Cake | 11/25 | 5/9 | 21 |

## Release gates

| Gate | Condition | Status |
| --- | --- | --- |
| G1 | No dead or wrongly labelled critical link | pass |
| G2 | No demo claim when there is only a login screen | pass |
| G3 | No unsupported claim | not run |
| G4 | No private or production data leak | not run |
| G5 | Every app and critical module shows version, status and evidence, or says unknown | pass |
| G6 | No bypass of auth, tenant or accounting gates | not run |
| G7 | Canonical, legacy URLs and projections intact | pass |
| G8 | No deployment without permission | pass |

## Work items

| Id | Work | Wave | Status | PR |
| --- | --- | --- | --- | --- |
| J00 | Independent baseline | 0 | in progress | — |
| J01 | First screen and menu by need | 1 | to do | — |
| J02 | Shared app page template | 1 | to do | — |
| J03 | Guest demo | 1 | in progress | [github.com/hoanganh8389/open-hub/pull/53](https://github.com/hoanganh8389/open-hub/pull/53) |
| J04 | Install quickstarts | 1 | to do | — |
| J05 | Learning articles | 1 | to do | — |
| J06 | Open BA search and filters | 2 | to do | — |
| J07 | Case studies with tests | 2 | to do | — |
| J08 | Module catalogue | 2 | to do | — |
| J09 | Build with AI hub | 2 | to do | — |
| J10 | Task prompts | 2 | to do | — |
| J11 | Request form | 2 | to do | — |
| J12 | Integration recipes | 3 | to do | — |
| J13 | Test kit | 3 | to do | — |
| J14 | CEO and sales readiness | 3 | to do | — |
| J15 | Language, SEO and links | 1 | in progress | [github.com/hoanganh8389/open-hub/pull/52](https://github.com/hoanganh8389/open-hub/pull/52), [github.com/hoanganh8389/bizcity-llm-router/pull/14](https://github.com/hoanganh8389/bizcity-llm-router/pull/14) |
| J16 | Before / after report | 3 | to do | — |
