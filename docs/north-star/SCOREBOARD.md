# Scoreboard triển khai canon (S01–S07) và backlog

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — baseline và backlog -->

Quyết định `BIZCITY-NORTH-STAR-2026-12-31`. Điểm này đo **việc đưa canon vào hệ**, không đo số doanh nghiệp tự chủ (VTOC: UNKNOWN). Không cộng với bảng điểm nào khác.

Mức 0 thiếu / sai · 1 ý tưởng · 2 artifact chưa kiểm · 3 có bằng chứng cơ bản, còn gap · 4 đủ cổng. Điểm = trọng số × mức / 4. Người chấm là agent thực hiện, **chưa có người soát độc lập**. <!-- [2026-12-31 11:32 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — chủ duyệt nội dung canon; điểm không đổi -->

| ID | Trọng số | Trước | Sau PR này | Bằng chứng / gap |
| --- | ---: | ---: | ---: | --- |
| S01 Canon & governance | 20 | 1 → 5 | 3 → 15 | `test/ecosystem-strategy.test.mjs`. Chủ duyệt nội dung 31/12. Gap: chưa merge, ZH chưa được người bản ngữ soát |
| S02 Coverage & propagation | 15 | 1 → 3,75 | 2 → 7,5 | [AUDIT](AUDIT.md). Gap: chưa lan truyền; Voice BLOCKED; nhiều repo chưa đọc |
| S03 Owner-first web / message | 15 | 2 → 7,5 | 2 → 7,5 | Trang chủ Owner First; tuyên ngôn chưa có tầm nhìn; chưa test người dùng |
| S04 Transferability & exit | 15 | 0 | 0 | NOT RUN |
| S05 Academy–Software–Masters | 10 | 1 → 2,5 | 1 → 2,5 | Trang Hub nêu mô hình đề xuất; chưa có pilot |
| S06 Outcome measurement | 15 | 0 | 1 → 3,75 | Định nghĩa đề xuất; chưa có nơi ghi, chưa fixture |
| S07 Trust / evidence / claims | 10 | 2 → 5 | 2 → 5 | `claimsPolicy` + audit có sẵn; chưa rà claim cấp hệ trên web |
| **Tổng** | **100** | **23,75** | **41,25** | Mục tiêu đề xuất ≥ 90, không blocker nghiêm trọng |

Phạm vi đang là **một phần**: Voice chưa xác minh.

## Backlog

Effort: S / M / L. Ngày đích: **chưa đặt**. Người chịu trách nhiệm: chủ dự án phân công; cột `Lane` là vai.

| ID | P | Việc | Lane | Phụ thuộc | Effort | Rủi ro | Nghiệm thu |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NS-01 | P0 | Chủ trả lời Voice là gì | chủ | | S | Chấm sai phạm vi | Có URL repo hoặc loại khỏi phạm vi |
| NS-02 | P1 | **XONG 31/12** — chủ duyệt sứ mệnh, giá trị, mục tiêu, audience, VTOC, EN / ZH | chủ | PR này | S | Lan truyền chữ chưa duyệt | `status` đổi trong `messaging.json` |
| NS-03 | P2 | Thêm nguyên văn tầm nhìn vào `/tuyen-ngon/` và chân trang; rà claim `/bang-gia/` | G2 (open-hub) | NS-02 | M | Đè việc đang dở ở open-hub | Render desktop + mobile trước / sau, link, SEO |
| NS-04 | P2 | bizcity-platform: tham chiếu canon, ghi chú thay thế tầm nhìn đời trước | G3 | PR này | S | Sửa lịch sử | Diff + CI platform |
| NS-05 | P2 | Dòng tham chiếu canon trong AGENTS.md của app và repo ngoài registry | G4, G6 | PR này | M | Chép trùng nội dung | Audit: thiếu ref = 0 |
| NS-06 | P2 | Twin Brain: kiểm xuất dữ liệu, phụ thuộc nhà cung cấp; setup: install → export → restore | G6 | | M | Claim "local" sai | Biên nhận chạy thử |
| NS-07 | P3 | Pilot O1–O6 đầu tiên trên một app với dữ liệu mẫu | G4, G7, G8 | NS-02 | L | Checklist thiếu chứng cứ tính là đạt | Một hồ sơ VTOC-Pilot có người soát |
| NS-08 | P3 | Nơi ghi biên nhận và phần tổng hợp dedup + fixture | G8 | NS-07 | M | Thu dữ liệu quá mức | Test dedup, expiry, test_flag |
| NS-09 | P3 | Lộ trình học và bàn giao Hub / Academy gắn outcome | G7 | NS-07 | L | Claim franchise, thu nhập | Bài thực hành hoàn thành, dedup |
| NS-10 | P4 | Kiểm drift định kỳ ngoài repo growth (stale ref, claim, bằng chứng hết hạn) trong `Ecosystem` workflow đang có | G1, G8 | NS-05 | M | CI đỏ vì repo mạng lỗi | Báo cáo hằng tuần, không chặn build sản phẩm |
| NS-11 | P4 | **XONG 31/12** (phiên chính báo đã cập nhật) — đối chiếu quy tắc giọng nói cấp người dùng (`R-OPENSILK-VOICE`, skill `opensilk-voice`) với ma trận audience | chủ, G1 | NS-02 | S | Agent đưa hero kinh nghiệm lên trang chủ | Hai nguồn cùng nói theo audience |
