# The red thread: correct books, your own data

**English** · [Tiếng Việt](RED-THREAD.vi.md)

<!-- [2026-12-08 08:16 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD — owner 2026-12-08: open-silk is the foundation framework for the owner's repositories; open-ketoan is the repository that brings Dual Trust together, can be deployed for real, and answers the public question of an open, self-owned accounting software. Init document: accounting-software pain points (sourced) → the core value that runs through marketing, SEO and GEO. -->

This page is the **core value that runs through every piece of Open Backend and Bizcity Open content**: posts, landing pages, READMEs, videos, talks, FAQ answers. Positioning and numbers stay in [POSITIONING](POSITIONING.md). This page answers the question in front of positioning: **why should anyone care**. Machine-readable: [`brand/messaging.json › redThread`](../brand/messaging.json).

Status: v1, 2026-12-08; the owner approves it in its PR. Research figures carry a source and date in [§8](#8-sources); re-read the original before quoting one. The Vietnamese edition is the working copy for the Vietnamese market.

## 1. The red thread in one sentence

> **Every piece of software that sells, buys or moves stock must post to books that are correct by accounting standards, and those books must belong to the business itself.**

Short: **Correct books. Your own data.** · VI: **Sổ đúng. Dữ liệu của mình.**

The red thread does not replace the headline. It is the reason behind it:

| Layer | Line | Role |
| --- | --- | --- |
| Why (red thread) | Correct books. Your own data. | The shared pain of owners, household businesses, accountants and developers |
| What (position) | An open-source framework for AI-built, accounting-connected business software, with Open Neuralese, a draft open standard that helps AI agents find and reuse business knowledge and capabilities. Agent Less. Build More. | Open Backend's promise to people who build software |
| Vision | Anyone can build and own trustworthy software with AI. | The long-term destination |

Every piece of content follows one arc: **a real pain (sourced) → why the old way does not solve it → Open Backend is the foundation → open-ketoan is where Dual Trust becomes real → you build your own software on it.**

### The thread as a picture <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

Business intent → vibe coding → business application → **accounting** (when money, stock or obligations move) → evidence → Business Silk → reuse.

It is a brand image, not a protocol: no app is forced to post to a ledger, and the thread is unrelated to any runtime or Silk ID.

## 2. Two roles: Open Backend is the foundation, open-ketoan is the proof

| | Open Backend ([open-backend](https://github.com/hoanganh8389/open-backend)) | Open-Kế Toán ([open-ketoan](https://github.com/hoanganh8389/open-ketoan)) |
| --- | --- | --- |
| What it is | The foundation framework of every Bizcity repository: tenants, users, permissions, master data, documents, sync, module lifecycle. It owns no business domain. | The open accounting application on Open Backend: documents, books, inventory, cost of goods, receivables and payables. It brings **Dual Trust** together: Technical Trust (from Open Backend) and Business & Accounting Trust (its own). |
| Speaks to | Developers, people who build software with AI | Business owners, household businesses, accountants, and developers who need an accounting core to post to |
| Lead line | "Don't let AI rebuild the foundation." | "Open, self-owned accounting software: correct books, your own data." |
| Why the public cares | Anyone can make software with AI; the question is whether it can be trusted | In 2026 millions of household businesses and small firms must keep their own books and file their own taxes; the question is which software, where the data lives, who owns it |

Storytelling rule: **talk about Open Backend through open-ketoan.** A framework is hard to picture; correct, open, self-hostable books are not. When introducing Open Backend, show open-ketoan as the first example of what the foundation makes possible.

<!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> **Where it leads first:** retail chains. The red thread is the reason; [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.md) is the sector, the three pillars and the proof each claim needs.

## 3. Pain map (research 2026-12-08)

Each pain lists the evidence, who feels it, what we **already have**, and what we **do not have** (never claim it).

### P1. 2026: the accounting rules change, and software must follow

- **Evidence:** Circular 99/2025/TT-BTC replaces Circular 200/2014/TT-BTC for every enterprise from 1 January 2026. Businesses may design their own accounting system instead of fixed forms; the "Statement of financial position" replaces the balance sheet; the chart of accounts, documents, books and reports move to new appendices (KPMG, LuatVietnam). Businesses worry about compliance during the transition (VnEconomy).
- **Who:** accountants, owners, every vendor with an accounting part.
- **We have:** open-ketoan posting packs per industry, including a TT99 trading-company sample; postings are declared data, not hard-coded.
- **Do not claim:** "fully TT99 compliant" or "all TT99 financial statements" without a check per report.

### P2. Household businesses lose the lump-sum tax: from "pay a flat fee" to "keep your own books"

- **Evidence:** Resolution 198/2025/QH15 ends the lump-sum tax from 1 January 2026; household businesses self-declare and pay tax on actual revenue, based on books, invoices and documents (VOH, VCCI). Resolution 68-NQ/TW counts about 940,000 enterprises and over 5 million household businesses, with a target of 2 million enterprises by 2030. E-invoices generated from cash registers became mandatory for households with revenue of 1 billion VND a year or more from 1 June 2025 (Decree 70/2025/NĐ-CP); by July 2025 only about 1% of 3.6 million households had adopted them (Tax Department, via VnEconomy). Exemption thresholds are being set by newer texts (Decree 68/2026/NĐ-CP) and press reports disagree: **do not quote a threshold before reading the original text**.
- **Who:** more than 5 million household businesses, most of which have never kept books.
- **We have:** a double-entry core, self-hosted with Docker, free of license fees.
- **Do not claim:** e-invoice issuing, cash-register integration, a household-business accounting regime. Call them **in progress / planned** only when a real roadmap item exists.

### P3. Sales in one place, accounting in another: double entry and month-end matching

- **Evidence:** when sales and accounting run on two systems, accountants re-key orders, customer and item lists are duplicated, stock and receivables drift apart, and period-end matching takes hours. The largest vendors write about this themselves (MISA AMIS, several articles).
- **Who:** accountants, shop owners, developers who write the bridge.
- **We have:** one shared master data (Open Backend); every sale, purchase and stock move posts to the double-entry ledger through one door (open-ketoan); open contracts so third-party POS and CRM can post.
- **Do not claim:** "never reconcile again". Say: **one source of data, fewer places to reconcile**.

### P4. Subscriptions per user, and locked-in data

- **Evidence:** the list price of a popular small-business accounting package is 6,150,000 VND a year plus 2,050,000 VND per extra user a year (MISA SME, list price checked 2026-12-08). Many small owners find the cost high against the benefit; the biggest risk when switching is not being able to export data, or losing access to it. Globally, among finance leaders surveyed, 44% hit hidden fees, 14% sudden price rises, and 81% switched to cheaper options because of price increases (Accounting Today).
- **Who:** owners, household businesses.
- **We have:** GPL-2.0-or-later, no license fee, self-hosted, data in the business's own PostgreSQL database, source code anyone can read to see how a number is computed.
- **Do not claim:** "completely free". Open source does not mean zero hosting, implementation or operating cost (already stated in the open-silk README). Never attack a named competitor.

### P5. Financial data is a target, and now there is a law

- **Evidence:** the Personal Data Protection Law 91/2025/QH15 and Decree 356/2025/NĐ-CP take effect on 1 January 2026; many businesses are still unsure about technical measures. In 2025 Vietnam saw about 552,000 cyber attacks, fewer than in 2024, but 52.3% of organisations reported damage (2024: 46.15%); the focus moved from ransomware to data theft (NCA, via VCCI and Nhân Dân).
- **Who:** owners, whoever runs IT.
- **We have:** Open Backend Technical Trust: role-based permissions, per-company data separation, logs, self-hosting; Prometheus / Grafana / Loki monitoring in open-ketoan.
- **Do not claim:** "absolutely secure", "compliant with the Personal Data Protection Law". Say: **self-hosted, you keep your data, permissions and logs built in**.

### P6. AI writes software fast, and gets the books wrong

- **Evidence:** a benchmark by an AI accounting vendor found that all 19 models failed at least a third of 101 accounting tasks, worst at bank reconciliation and month-end close (DualEntry, via CFO.com; no independent replication yet). A balanced entry can still use the wrong account, date or entity. Sources agree on the controls: accounting rules enforced in code outside the model, original postings kept and corrected by reversal, an audit trail.
- **Who:** developers vibe-coding sales, inventory and CRM apps; owners who use those apps.
- **We have:** exactly those controls in open-ketoan: an **append-only ledger** (mistakes are reversed, never deleted), posting rules checked in the core, and **AI may only propose draft documents and entries, always waiting for human approval**. This is our strongest and most distinctive story: *AI-native, but AI never overrides accounting rules.*
- **Do not claim:** "AI cannot make mistakes". Say: **when AI is wrong, the books are not**, because AI never writes to them directly.

### P7. The state will provide shared accounting software: a question of openness

- **Evidence:** Decree 20/2026/NĐ-CP (15 January 2026), Article 10: the state supports free digital platforms and shared accounting software, integrated with e-invoices and digital signatures, for small and micro enterprises and household businesses; the Ministry of Finance procures them; the software must meet minimum accounting requirements (clause 4) (LSVN, VOH, Cần Thơ legal portal; full text not yet checked).
- **Why it matters:** when millions of units use one shared accounting software, the public question is whether the calculations are transparent, who owns the data, and whether data can leave with you when the provider changes. An accounting core that is **open source, readable and self-hostable** is the natural answer.
- **Do not claim:** "chosen by the state", "meets Decree 20". Only say **why shared accounting should be open**; any claim to meet the minimum requirements needs a requirement-by-requirement table with evidence.

### P8. Small businesses have no accounting department

- **Evidence (weaker, vendor sources):** small firms rarely have a professional accounting team; the owner does it or outsources it.
- **We have:** postings declared per industry pack; daily transactions (sell, buy, receive, pay) generate entries; an outsourced accountant reads the same books.
- **Do not claim:** "no accountant needed".

## 4. Message house

**Roof:** Correct books. Your own data.

| Pillar | Correct books | Your own data | Build fast with AI |
| --- | --- | --- | --- |
| Promise | Every transaction posts to a double-entry ledger by Vietnamese accounting standards; mistakes are reversed, never deleted | Open source, self-hosted, data in your own database; changing provider does not lose your data | Start with 90% done; AI writes only your own business logic |
| Dual Trust side | Business & Accounting Trust (open-ketoan) | Technical Trust (Open Backend) | Both, for every app on the foundation |
| Proof we have | Append-only ledger; TT99 trading posting pack; AI proposes drafts that wait for approval | GPL-2.0-or-later; Docker self-install; permissions, company separation, logs, monitoring | Agent Skills for Claude Code, Cursor, Codex, Gemini CLI; Clone Everything |
| Pains answered | P1, P3, P6, P8 | P4, P5, P7 | P2, P6 |
| Primary keywords | TT99 accounting software · double-entry ledger for AI-built apps | open source accounting software · own your data | build accounting software with AI · Start with 90% done |

## 5. One angle per audience

| Audience | Lead pain | Main line | Call to action |
| --- | --- | --- | --- |
| Owners, household businesses | P2, P4, P5 | "From 2026 you keep your own books. Keep them in books you own, not rented per user." | Visit bizcity.vn, self-install or use an implementation partner |
| Accountants | P1, P3, P8 | "One set of books that every sales app posts to. Mistakes get a reversal; nobody can erase history." | Read the posting packs, try the demo |
| Developers | P6, P3 | "AI writes a sales app in an afternoon. For correct books, post to open-ketoan; don't let AI invent accounting." | Star Open Backend, run Clone Everything |
| Associations, regulators, press | P7, P2 | "Shared accounting for millions of households should be open: readable calculations, data that belongs to its users." | Read the manifesto, contact us about a Hub |

## 6. SEO and GEO

### Keywords (added to `registry/keywords.json › accounting › supporting`)

phần mềm kế toán mã nguồn mở · phần mềm kế toán miễn phí tự cài · phần mềm kế toán Thông tư 99 · sổ sách kế toán hộ kinh doanh bỏ thuế khoán · phần mềm bán hàng liên thông kế toán · open source accounting software Vietnam · append-only ledger for AI agents.

"Cash-register e-invoice" is **not** a target keyword until the feature exists.

### Topic clusters on bizcity.vn

| Pillar page | Supporting articles (one pain each, ending on the red thread) |
| --- | --- |
| Open, self-owned accounting (open-ketoan) | Circular 99 replaces Circular 200: what accounting software must change (P1) · Household businesses after the lump-sum tax: where to start keeping books (P2) · Why sales and accounting must share one set of books (P3) · Taking your accounting data with you when you switch (P4) · Shared accounting software should be open source (P7) |
| Open Backend for developers | Let AI write the sales app while the books stay correct (P6) · Append-only ledgers and reversals, explained for developers · Post from your POS / CRM to open-ketoan in four steps |

Each article: keyword in the title; the first paragraph answers the question in 2–3 sentences (so AI engines can quote it); one table or list; dated sources; an FAQ at the end (`FAQPage` when the FAQ is visible, [GEO §8](GEO.md)); links to open-ketoan and Open Backend.

### GEO

- README FAQ answers (`messaging.json › faq`) keep the red thread: "Does it handle Vietnamese accounting?" is where open-ketoan appears.
- The prompt suite ([`registry/geo-prompts.json`](../registry/geo-prompts.json), PR #36) already asks about MISA alternatives, TT99, household businesses and ledgers for AI apps. At the next baseline change, add prompts for P2 (lump-sum tax), P5 (self-hosted accounting data) and P7 (open shared accounting software).
- Entities: keep **Open Backend** (framework) and **Open-Kế Toán / open-ketoan** (accounting application) exactly as in [`registry/entities.json`](../registry/entities.json); do not call open-ketoan an "accounting framework" in new content, so AI engines do not merge the two entities.

## 7. The red-thread test (before publishing anything)

1. Does it touch at least one pain in §3?
2. Does it come back to **correct books** or **your own data**?
3. Is every capability mentioned **already shipped** (or clearly marked planned)?
4. Does every number carry a source and date, and every target the word "target" ([POSITIONING](POSITIONING.md))?
5. Does it link to open-ketoan (correct books) and Open Backend (the foundation)?

A "no" to question 3 or 4: do not publish.

## 8. Sources

Accessed 2026-12-08. Mostly press and software-vendor pages; check legal figures against the original text before quoting.

- Circular 99/2025/TT-BTC: [KPMG Vietnam](https://kpmg.com/vn/vi/home/phan-tich-chuyen-sau/2025/11/key-changes-in-vietnamese-accounting-system-for-enterprises.html) · [LuatVietnam](https://luatvietnam.vn/thue-phi-le-phi/diem-moi-cua-thong-tu-99-ve-che-do-ke-toan-doanh-nghiep-565-105064-article.html) · [VnEconomy](https://vneconomy.vn/doanh-nghiep-lo-gap-nan-rui-ro-tuan-thu-giua-che-do-ke-toan-cu-va-moi.htm)
- End of the lump-sum tax: [VOH](https://voh.com.vn/kinh-te/tu-112026-chinh-thuc-bo-thue-khoan-chuyen-sang-ke-khai-thue-642709.html) · [VCCI](https://www.vcci.com.vn/tin-tuc/xoa-bo-thue-khoan-nhung-diem-quan-trong-ho-kinh-doanh-can-luu-y) · [Thư viện pháp luật](https://thuvienphapluat.vn/hoi-dap-phap-luat/quy-dinh-moi-ve-bo-thue-khoan-ho-kinh-doanh-tu-112026-the-nao-138066106.html)
- Resolution 68, enterprises and household businesses: [Nhân Dân](https://nhandan.vn/post-886027.html) · [VietNamNet](https://vietnamnet.vn/mot-nam-nghi-quyet-68-vi-sao-muc-tieu-2-trieu-doanh-nghiep-van-con-rat-xa-2515971.html)
- Cash-register e-invoices, Decree 70/2025: [VnEconomy](https://vneconomy.vn/chay-nuoc-rut-ap-dung-hoa-don-dien-tu-voi-ho-va-ca-nhan-kinh-doanh.htm) · [VCCI](https://www.vcci.com.vn/tin-tuc/ho-ca-nhan-kinh-doanh-chu-dong-ra-soat-doanh-thu-ap-dung-hoa-don-dien-tu-tu-may-tinh-tien)
- Sales and accounting apart: [MISA AMIS](https://amis.misa.vn/1188/bat-cap-khi-ke-toan-voi-ban-hang-khong-lien-ket/) · [MISA AMIS, duplicate lists](https://amis.misa.vn/284293/ke-toan-kinh-doanh-trung-danh-muc/)
- Cost and lock-in: [MISA SME pricing](https://sme.misa.vn/) · [Accounting Today](https://www.accountingtoday.com/news/finance-cpas-see-hidden-fees-price-hikes-in-software) · [Capterra](https://www.capterra.com/resources/switching-accounting-software-problems-risks/)
- Data and cyber security: [VnEconomy, data protection law](https://vneconomy.vn/nhung-diem-moi-trong-luat-bao-ve-du-lieu-ca-nhan-tu-112026.htm) · [PwC Vietnam](https://www.pwc.com/vn/vn/publications/legal-news-brief/250811-personal-data-protection-law.html) · [VCCI, cyber security 2025](https://www.vcci.com.vn/news/an-ninh-mang-viet-nam-2025-giam-so-luong-nhung-gia-tang-thiet-hai)
- AI and accounting: [CFO.com](https://www.cfo.com/news/the-best-ai-model-still-fails-1-in-5-accounting-tasks-Claude-Opus-OpenAI-GPT/818100/) · [DualEntry](https://www.dualentry.com/blog/ai-still-fails-one-third-of-real-accounting-tasks) · [Modern Treasury](https://www.moderntreasury.com/journal/how-well-do-llms-know-double-entry-accounting) · [Programming Insider](https://programminginsider.com/when-ai-can-write-to-the-ledger-five-controls-every-small-business-needs/)
- Decree 20/2026, shared accounting software: [LSVN](https://lsvn.vn/mien-phi-phan-mem-ke-toan-cho-ho-kinh-doanh-a168563.html) · [VOH](https://voh.com.vn/phap-luat/ho-kinh-doanh-duoc-dung-phan-mem-ke-toan-tich-hop-mien-phi-647082.html) · [Cần Thơ legal portal](https://pbgdpl.cantho.gov.vn/quy-dinh-ho-tro-nghien-cuu-phat-trien-va-ung-dung-khoa-hoc-cong-nghe-doi-moi-sang-tao-va-chuyen-doi-so-va-ho-tro-cung-cap-mien-phi-cac-nen-tang-so-phan-mem-ke-toan-dung-chung-cho-doanh-nghiep-nho-sieu-nho-ho-kinh-doanh-va-ca-nhan-kinh-doanh)
