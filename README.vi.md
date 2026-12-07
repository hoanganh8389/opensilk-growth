# OpenSilk Growth

[English](README.md) · **Tiếng Việt**

<!-- opensilk:value:start -->
> **Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**
>
> Mỗi lần vibe-code một ứng dụng doanh nghiệp, AI lại dựng lại dữ liệu gốc, luồng chứng từ, phân quyền, cấu trúc cơ sở dữ liệu và tích hợp. Nếu phần lớn nền móng đó đã có sẵn thì sao?
>
> - Bắt đầu với 90% đã hoàn tất. Xây dựng với Dual Trust.
> - AI không cần xây lại nền móng. Con người không cần trở thành chuyên gia kỹ thuật. Cả hai tập trung vào nghiệp vụ.
> - Làm chủ mã nguồn và dữ liệu.
>
> <sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo. Bằng chứng: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### Bộ máy phân phối của OpenSilk: một tuyên bố giá trị, một bản đồ từ khoá, một chuẩn repo, được GitHub Actions kiểm.

Mọi repo OpenSilk và Bizcity Open nói cùng một lời hứa và dẫn tới cùng một bằng chứng. Repo này là nơi viết điều đó một lần và kiểm ở mọi nơi, để mỗi sản phẩm không phải tự marketing tới developer từ đầu.

**Hai định hướng, hai repo.** Repo này giữ **định hướng marketing**: tầm nhìn, sứ mệnh, giá trị, tuyên bố giá trị, từ khoá, chính sách tuyên bố và các con số được phép công bố ([POSITIONING](docs/POSITIONING.vi.md)). [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) giữ **định hướng kỹ thuật**: chuẩn, schema hợp đồng và bộ kiểm tương thích. Repo sản phẩm trỏ về cả hai thay vì tự viết.

## Có gì ở đây

| Đường dẫn | Nội dung |
| --- | --- |
| [`brand/messaging.json`](brand/messaging.json) | Tuyên bố giá trị (EN + VI), mục tiêu, câu kết, và **chính sách tuyên bố** cho các con số 90% |
| [`registry/repositories.json`](registry/repositories.json) | Mọi repo: vai trò, mô tả GitHub, topic, bộ file bắt buộc, từ khoá nhắm tới |
| [`registry/keywords.json`](registry/keywords.json) | Những gì developer tìm, gom theo cụm; "Start with 90% done" là từ khoá chính |
| [`registry/skills.json`](registry/skills.json) | Mọi Agent Skill, repo gốc và bản sao |
| [`registry/entities.json`](registry/entities.json) | Thực thể chuẩn (OpenSilk, Open-Kế Toán, Clone Everything, Dual Trust…): một id, một mô tả, cho công cụ tìm kiếm và AI |
| [`automation/`](automation) | Script Node không phụ thuộc: audit, khối README, đồng bộ metadata, dò repo, kiểm skill, llms.txt, đo độ hiện diện |
| [`skills/`](skills) | Skill tăng trưởng cho agent: SEO repo, để skill được tìm thấy, phát hành skill, tối ưu AI search, công bố benchmark, viết nội dung, gieo cộng đồng |
| [`docs/POSITIONING.vi.md`](docs/POSITIONING.vi.md) | Tầm nhìn, sứ mệnh, North Star, giá trị, con số được công bố (mục tiêu, chưa đo) và dự án nổi bật |
| [`docs/STRATEGY.vi.md`](docs/STRATEGY.vi.md) | Định vị, phễu, bản đồ từ khoá, kế hoạch 90 ngày, chỉ số |
| [`docs/GEO.vi.md`](docs/GEO.vi.md) | Chuẩn GEO: mỗi repo, bản fork và repo nghiệp vụ công bố gì (`docs/geo.json`), trạng thái tin cậy trung thực, cách lan toả |
| [`docs/DISTRIBUTION.vi.md`](docs/DISTRIBUTION.vi.md) | Cẩm nang để developer dùng skill: luật ép bằng máy, checklist phát hành, kênh phân phối |
| [`llms.txt`](llms.txt), [`ECOSYSTEM.md`](ECOSYSTEM.md) | Bản đồ hệ sinh thái sinh tự động cho AI search và cho người đọc |

## Chuẩn hoá SEO repo bằng GitHub Actions

Thêm một file vào repo OpenSilk bất kỳ:

```yaml
# .github/workflows/opensilk-seo.yml
name: OpenSilk SEO
on: { push: { branches: [main] }, pull_request: {}, workflow_dispatch: {} }
jobs:
  seo:
    uses: hoanganh8389/opensilk-growth/.github/workflows/repo-seo.yml@main
```

Mỗi lần push sẽ kiểm: đủ file theo loại repo, khối giá trị và khối hệ sinh thái đúng bản mới nhất, mọi chữ "90%" đều ghi rõ là mục tiêu, skill có frontmatter hợp lệ, có từ khoá chính, mô tả và topic trên GitHub khớp registry. [`ecosystem.yml`](.github/workflows/ecosystem.yml) audit mọi repo hằng tuần và đồng bộ metadata khi được gọi (secret `OPENSILK_ADMIN_TOKEN`).

## Chạy tại máy

Cần Node ≥ 22.12, và để đọc GitHub thì `gh auth login` hoặc `GITHUB_TOKEN`. Clone các repo cạnh nhau (`../opensilk-agent-kit`, …).

```bash
npm test                                                     # test của chính bộ chuẩn
npm run audit                                                # mọi repo: bản ở máy nếu có, không thì GitHub → reports/seo-audit.md
npm run blocks -- --repo opensilk-crm-kit --dir ../opensilk-crm-kit --write   # ghi khối giá trị + hệ sinh thái
npm run sync                                                 # chạy thử: mô tả + topic → GitHub
npm run sync -- --apply                                      # ghi thật
npm run new-skill -- --name opensilk-pos --home opensilk-erp-kit --needs pos --job "Build a POS" --uses "open-silk + open-ketoan" --when "the user wants a POS"   # skill đúng chuẩn, đã đăng ký
npm run skills                                               # kiểm SKILL.md và bản sao
npm run sitemap                                              # sinh lại llms.txt và ECOSYSTEM.md
npm run discover                                             # repo công khai giống OpenSilk nhưng chưa đăng ký
npm run visibility                                           # thứ hạng GitHub search theo từ khoá + bảng kiểm AI
```

## Đổi thông điệp

Sửa `brand/messaging.json`, chạy `npm test`, rồi `npm run blocks -- --repo <tên> --dir <đường dẫn> --write` cho từng repo và commit ở đó. Audit đánh trượt repo nào có khối cũ, nên lệch là thấy ngay.

## Thêm một sản phẩm vào hệ sinh thái

1. Thêm vào `registry/repositories.json` (vai trò, mô tả chứa từ khoá chính, topic, nhãn `short`) và vào `targets` của cụm từ khoá tương ứng.
2. Thêm skill vào `registry/skills.json`.
3. Trong repo: đủ file bắt buộc, khối sinh tự động, file workflow ở trên.
4. `npm run sync -- --repo <tên> --apply`, `npm run sitemap`.

<!-- opensilk:scoreboard:start -->
## Tầm nhìn và bảng chỉ số cho ứng dụng doanh nghiệp do AI xây dựng

**Tầm nhìn:** Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy.

**Sứ mệnh:** Dân chủ hoá quyền làm chủ công nghệ, dữ liệu và nghiệp vụ, để con người và AI xây, dùng, thay thế và nâng cấp ứng dụng độc lập như một hệ thống xuyên suốt, tin cậy, tự chủ.

**North Star:** Thời gian và chi phí để biến một ý định nghiệp vụ thành kết quả đúng, an toàn, kiểm chứng được và duy trì được, không phải số dòng code sinh ra.

| Chỉ số North Star | Mục tiêu D90 | Mục tiêu D365 |
| --- | ---: | ---: |
| PE03 · Cost per accepted app reduction | ≥ 40 % | ≥ 60 % |
| PE04 · Time to trusted app reduction | ≥ 50 % | ≥ 70 % |
| AD11 · Organic agent selection rate | ≥ 15 % | ≥ 35 % |
| BR03 · Business reuse rate | ≥ 40 % | ≥ 65 % |
| FW01 · Verified learning conversion | ≥ 75 % | ≥ 95 % |
| FW03 · Known error recurrence | ≤ 15 / 1000 runs | ≤ 4 / 1000 runs |
| TR08 · Context continuity task success | ≥ 90 % | ≥ 98 % |
| AP01 · Repeat adoption | ≥ 35 % | ≥ 60 % |
| AP03 · Verified cross-app agent task rate | ≥ 90 % | ≥ 98 % |

<sub>Đây là mục tiêu R&D, chưa phải kết quả đo; baseline đang được đo. Trạng thái sống, bằng chứng và cả 59 chỉ số: [Bảng chỉ số áp dụng OpenSilk](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.vi.md) · chiến lược: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- opensilk:ecosystem:start -->
## Hệ sinh thái OpenSilk

| Repo | Vai trò |
| --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Danh mục Agent Skills và plugin marketplace cho Claude Code |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: benchmark token và chi phí tái lập được |
| **opensilk-growth** (repo này) | Phân phối: tuyên bố giá trị, từ khoá, audit SEO |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Bắt đầu ở đây: skill + lõi ghim + công cụ `plan/fetch/verify` |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: bán hàng, mua hàng, kho, kế toán, khách hàng |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Phần mềm kế toán, hoặc ghi sổ mọi ứng dụng vào sổ cái thật |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: một contact_id xuyên kênh, hộp thư |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | Một tài liệu nghiệp vụ → một ứng dụng trong 10 phút |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | Một file Excel → một ứng dụng chạy được |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | Ứng dụng bạn đã làm cùng AI → bằng chứng sẵn sàng đưa vào sử dụng |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Lõi `@bizcity/*`: dữ liệu gốc, chứng từ, đồng bộ |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | POS bán lẻ cho chuỗi cửa hàng (P0: thiết kế, chưa có mã) |

_Bớt xây hạ tầng. Xây thêm nghiệp vụ. Làm chủ mã nguồn. Làm chủ dữ liệu._
<!-- opensilk:ecosystem:end -->

## Giấy phép

[MIT](LICENSE).

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Bắt đầu với 90% đã hoàn tất.**

Một tài liệu nghiệp vụ. Một ứng dụng. 10 phút.

Không cần xây dựng mọi thứ từ đầu. Chỉ cần tập trung vào nghiệp vụ đặc thù của bạn.

Phát triển nhanh. Tin cậy. Kết nối xuyên suốt.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

⭐ [Star OpenSilk trên GitHub](https://github.com/hoanganh8389/open-silk) · [Báo lỗi](https://github.com/hoanganh8389/opensilk-growth/issues) — Được xây dựng công khai bởi nhóm OpenSilk.

<sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo.</sub>
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
