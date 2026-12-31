# Chiến lược tăng trưởng Open Backend

[English](STRATEGY.md)

## Định vị <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

<!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — chủ chốt 2026-12-19: lớp kinh nghiệm --> **AI có trí thông minh. Silks trao cho AI kinh nghiệm.** Framework mã nguồn mở tích lũy kinh nghiệm nghiệp vụ thực tế thành Silks dùng lại được, để AI xây phần mềm doanh nghiệp liên thông kế toán trên một ERP Core, kèm Open Neuralese, chuẩn mở (bản nháp) giúp agent AI tìm, kiểm và dùng lại kinh nghiệm đó. Điểm mạnh: **Agent Less. Build More.** Lý do: **Sổ đúng. Dữ liệu của mình.** Định vị đầy đủ, phân tầng phạm vi và đối tượng: [POSITIONING](POSITIONING.vi.md).

Ta không cạnh tranh như "thêm một ERP" hay một backend chung. Ta cạnh tranh ở đúng một khoảnh khắc: có người nhờ agent xây phần mềm bán, mua, xuất nhập kho hay thu tiền, thấy nó dựng lại cùng một nền móng, rồi không đối được số.

Cụm từ khoá ngôi sao Bắc Đẩu: **accounting-connected business software** (order-to-ledger, POS vào sổ, giá vốn, mua hàng tới thanh toán, CRM nối kế toán). "Start with 90% done", "build business software" và "giảm token khi vibe code" là cụm hỗ trợ. Repo nào cũng chạm cụm chính; mỗi repo còn giữ một từ khoá nghiệp vụ riêng.

Tuyên bố: 90% và "10 phút" là **mục tiêu** cho tới khi `opensilk-benchmarks` công bố kết quả tái lập được (xem `brand/messaging.json` → `claimsPolicy`). Dev vốn nghi ngờ lời hứa tiết kiệm token, nên ta thắng bằng cách công khai phương pháp đo.

<!-- [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 -->
<!-- [2026-12-31 11:15 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR -->
**Phạm vi:** tầm nhìn, sứ mệnh, North Star bên dưới là của Open Backend. Tầng hệ sinh thái đứng trên là `BIZCITY-NORTH-STAR-2026-12-31` trong [POSITIONING](POSITIONING.vi.md): outcome trước (doanh nghiệp đủ khả năng tự làm chủ công nghệ), rồi mới tới các chỉ số dẫn động này. Cụm từ khoá giữ đúng mục tiêu riêng.

## Tầm nhìn, sứ mệnh, North Star (chốt 2026-12-05; tầm nhìn đổi 2026-12-06)

- **Tầm nhìn:** Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy.
- **Sứ mệnh:** Dân chủ hoá quyền làm chủ công nghệ, dữ liệu và nghiệp vụ, để con người và AI xây, dùng, thay thế và nâng cấp ứng dụng độc lập như một hệ thống xuyên suốt, tin cậy, tự chủ.
- **Luận điểm:** Trí thông minh không phải là kinh nghiệm. Ghi lại kinh nghiệm thực tế thành Silks dùng lại được. Mô hình thay đổi; kinh nghiệm có thể tích lũy. Con người giữ thẩm quyền về mục tiêu nghiệp vụ, chính sách và các bất biến. <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — chủ chốt 2026-12-19: lớp kinh nghiệm -->
- **North Star:** thời gian và chi phí để biến một ý định nghiệp vụ thành kết quả đúng, an toàn, kiểm chứng được và duy trì được, không phải số dòng code sinh ra. Open Backend phải được chọn vì hiệu quả đã chứng minh, không phải vì ép agent dùng.

Bản đầy đủ (kiến trúc lấy agent làm trung tâm, ngữ cảnh là tài sản, hợp đồng công cụ, Zero Friction tám cấp, Business Registry, bánh đà tăng trưởng, SilkBench, lộ trình D0–D365) là bản chuẩn ở [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md); tệp này chỉ ánh xạ sang phân phối. Câu chữ nằm ở `brand/messaging.json` (`vision`, `mission`, `thesis`, `northStar`, `maxim`).

Giá trị, con số được công bố (mục tiêu thời gian ra ứng dụng) và dự án nổi bật: [POSITIONING.vi.md](POSITIONING.vi.md). Repo này giữ định hướng marketing; bizcity-platform giữ định hướng kỹ thuật.

<!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> **Retail Leadership North Star (2026-12-09):** ngành Bizcity Open dẫn đầu trước (bán lẻ, thương mại, e-commerce tại Việt Nam; 100.000 đơn/ngày là mục tiêu), ba trụ cột và các bậc bằng chứng: [RETAIL-LEADERSHIP.vi.md](RETAIL-LEADERSHIP.vi.md).

### Zero Friction tám cấp

| Cấp | Ma sát cần bỏ | Small win đầu (mục tiêu D90) |
| --- | --- | --- |
| ZF1 Khám phá | agent không biết dùng gì | tìm trong registry, Recall@5 ≥ 80 % |
| ZF2 Học | đọc quá nhiều tài liệu, gọi sai API | golden path có phiên bản, tài liệu lỗi, đánh giá skill |
| ZF3 Cài đặt | cài tay, xung đột phụ thuộc | app mẫu p50 ≤ 2 phút, chạy lần đầu thành công ≥ 95 % |
| ZF4 Cấu hình | phải chọn lại stack, bí mật, cổng | trung vị ≤ 1 lần sửa cấu hình kỹ thuật |
| ZF5 Nghiệp vụ | viết lại nghiệp vụ, thiếu test | MVP nhỏ ≤ 10 phút, tái dùng ≥ 40 % |
| ZF6 Liên thông | ánh xạ tuỳ tiện, dữ liệu đứt | test chạy lại giữa app, định danh, đối chiếu |
| ZF7 Triển khai | dựng hạ tầng lâu, không có khôi phục | staging đã kiểm p50 ≤ 10 phút |
| ZF8 Nâng cấp | nâng lõi làm vỡ plugin / CSDL | diễn tập ≥ 95 %, không hồi quy nghiêm trọng |

Mọi con số là mục tiêu R&D, chưa phải kết quả đo.

### Bốn mức adoption (không trộn trong một con số)

L1 gọi rõ (người dùng yêu cầu Open Backend) · L2 đã cài (agent tự gọi skill đã cài) · L3 tìm được (chưa cài skill, tìm kiếm trung lập, agent tự chọn) · L4 nhận biết sẵn (không gợi ý, không tìm). Mỗi mức đo riêng.

### SEO ba chiều

| Chiều | Việc làm | Đo bằng |
| --- | --- | --- |
| Tìm kiếm | trang tĩnh, tiêu đề / mô tả riêng, URL chuẩn, sitemap, liên kết nội bộ theo phân loại | AD01–AD04 |
| Người dùng | trang theo ý định (POS bán lẻ, kho theo hạn dùng, tiệm vàng…) có phù hợp / không phù hợp, quickstart, bằng chứng | AD05, AD12 |
| Agent | manifest máy đọc, ID ổn định, phân loại năng lực (VI / EN), schema, ví dụ đã kiểm, `llms.txt` | AD06–AD12 |

Không mua link, không trang cửa ngõ, không nhồi từ khoá, không cloaking. Việc đánh chỉ mục và thứ hạng do công cụ tìm kiếm quyết định: không hứa ngày hay thứ hạng.

## Ba tài sản chiến lược

| Tài sản | Nhiệm vụ | Nắm giữ |
| --- | --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Năng lực: agent làm được gì với Open Backend | Agent Skills, plugin marketplace cho Claude Code, cách cài cho Cursor / Codex / Gemini CLI |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: giá trị có thật không? | phương pháp, đề bài, bộ đếm token, kết quả |
| opensilk-growth (repo này) | Phân phối: ai tìm thấy nó | tuyên bố giá trị, bản đồ từ khoá, registry repo, audit SEO + AI search, cẩm nang nội dung và gieo cộng đồng |

Mọi sản phẩm Bizcity Open (open-ketoan, open-cake, open-kiot, open-silk, các kit sau này) cắm vào ba tài sản này thay vì tự làm marketing cho developer từ đầu: đăng ký repo, phát hành một skill, thêm một đề bài benchmark.

## Bánh đà

```
skill → dev dùng thử → chạy benchmark → số liệu có nguồn
  ↑                                              ↓
thêm kit, skill ← người đóng góp ← được tìm thấy ← nội dung + thứ hạng
```

## Phễu và tài sản phục vụ từng bước

1. **Tìm thấy**: GitHub search (mô tả, topic, từ khoá ở H1/H3), câu trả lời AI (llms.txt, mục viết theo dạng hỏi–đáp), awesome list.
2. **Dùng thử** trong 2 phút: khối "Try this prompt" + `install-skill` + `/plugin marketplace add hoanganh8389/opensilk-skills`.
3. **Tin**: bảng trạng thái trung thực trong mỗi kit; phương pháp và lượt chạy trong opensilk-benchmarks.
4. **Áp dụng**: kit ghim nguồn đã kiểm; `plan → fetch → deps → verify`.
5. **Đóng góp**: CONTRIBUTING.md ở mọi repo; luồng "ứng viên lõi" từ skill.

## Bản đồ từ khoá

Nguồn chuẩn: [`registry/keywords.json`](../registry/keywords.json). Bảng nhóm từ khoá giống bản tiếng Anh; cột nhóm tiếng Việt: Tiết kiệm token, Vibe coding, ERP, Framework, Kế toán, Bán lẻ, Dữ liệu, Kiến trúc, Skill, Tự chủ, CRM, Bằng chứng.

## Chuẩn được thi hành bằng máy

- `brand/messaging.json` là nơi duy nhất viết tuyên bố giá trị. README nhận nó qua khối sinh tự động.
- `registry/repositories.json` giữ mô tả, topic, vai trò và danh sách file bắt buộc của từng repo.
- Workflow dùng lại `repo-seo.yml` audit mỗi repo khi push; `ecosystem.yml` audit tất cả hằng tuần. Tại máy: `npm run audit`.

## Nhịp làm việc

| Khi nào | Việc |
| --- | --- |
| Mỗi lần push | audit repo (workflow, hoặc `npm run audit` khi Actions chưa chạy được) |
| Hằng tuần | `npm run audit:remote`, `npm run discover` |
| Hằng tháng | `npm run visibility`; làm tiếp hai cụm từ khoá yếu nhất |
| Mỗi bản phát hành | `skill-publishing`, CHANGELOG, một bài viết, ghi sổ gieo cộng đồng |

## 90 ngày đầu

| Tuần | Kết quả |
| --- | --- |
| 1–2 | Chuẩn chạy: ba tài sản công khai, mọi kit qua audit, metadata đồng bộ, profile README, ghim repo |
| 3–6 | Đề bài benchmark đầu (`crm-contacts`) chạy N=5 mỗi nhánh; bài phương pháp (EN + VI); gửi opensilk-skills vào awesome list Claude Code / Cursor / agent skills |
| 7–10 | Đề bài thứ hai (`pos-to-ledger`); công bố trung vị trung thực; Show HN bằng phương pháp, không bằng lời hứa |
| 11–13 | Xem `reports/visibility-*`; top 10 GitHub search cho ít nhất 6 từ khoá chính; lên kế hoạch kit tiếp |

## Chỉ số

<!-- [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 -->
**Bảng chỉ số công khai:** [reports/scoreboard.vi.md](../reports/scoreboard.vi.md) — 59 chỉ số của bảng chỉ số áp dụng (danh mục ở bizcity-platform, `bizcity_adoption_scoreboard@1`), mục tiêu D30–D365, số đo kèm bằng chứng, cổng bắt buộc hiện riêng. Cập nhật: sửa `registry/scoreboard-actuals.json` rồi `npm run scoreboard`; mọi README đã đăng ký mang khối `scoreboard` (tầm nhìn + mục tiêu North Star + liên kết). Các chỉ số phân phối dưới đây nuôi nhóm AD.

- Thứ hạng GitHub search theo từ khoá chính (`npm run visibility`).
- Số lần câu trả lời AI nhắc tới Open Backend theo từng engine (bảng tay trong cùng báo cáo).
- Sao, lượt clone duy nhất và nguồn giới thiệu mỗi repo (GitHub traffic API).
- Số lượt benchmark đã chạy và trung vị chênh lệch token theo đề bài.
