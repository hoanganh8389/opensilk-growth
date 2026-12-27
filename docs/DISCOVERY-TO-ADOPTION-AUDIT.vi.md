# Từ được tìm thấy đến được dùng — rà soát hiện trạng

<!-- [2026-12-27 06:36 PM Johnny Chu - Chu Hoàng Anh] D2A-0 — bản tiếng Việt của bảng rà soát -->

[English](DISCOVERY-TO-ADOPTION-AUDIT.md) · **Tiếng Việt**

Những gì đã có và còn thiếu để OpenSilk đi từ **được tìm thấy thụ động** đến **được dùng chủ động** và **được kế thừa có kiểm chứng**. Mỗi dòng trỏ tới tệp và dòng ở một commit cố định để người duyệt kiểm lại. Trang này không phải số đo: con số chưa đo giữ **UNKNOWN**.

Liên quan: [Lộ trình](DISCOVERY-TO-ADOPTION-ROADMAP.vi.md) · [Bảng điểm](DISCOVERY-TO-ADOPTION-SCOREBOARD.vi.md). Bảng chi tiết từng năng lực (CURRENT / GAP / REUSE / EXTEND / NEW, kèm đường dẫn tệp và dòng) nằm ở [bản tiếng Anh](DISCOVERY-TO-ADOPTION-AUDIT.md); bản này giữ các kết luận.

## Commit đã rà (2026-12-27)

| Repo | Commit | Vai trò |
| --- | --- | --- |
| opensilk-growth | `2eaefb6` | thông điệp, sổ đăng ký, khối README, dựng bảng điểm, GEO |
| bizcity-platform | `a29963f` | danh mục KPI và máy kiểm, Open Neuralese, Silk Index, library agent, biên nhận |
| open-silk | `efa8986b` | lõi, Sổ lỗi, Sổ bằng chứng, Trust Silk, README |
| open-ba | `c691612` | trang Open BA, bản sao thư viện |
| tracking-open-library | `479b7d7` (0.26.0) | trang symbol, trang Open BA, REST API `bizcity-library/v1` |
| open-hub | `8f0b637` (2.16.0) | giao diện bizcity.vn: robots.txt, llms.txt, sitemap, JSON-LD |
| agentless-skill | `cd35d9e` | AgentLess Skill |
| opensilk-benchmarks | `9b5b4eb` | bộ chạy benchmark và biên nhận |

## Năm phát hiện làm đổi kế hoạch

1. **Hôm nay chưa tìm được bằng tiếng Trung.** Mọi bộ tách từ chỉ giữ `[a-z0-9]` (bizcity-platform `tools/silk.mjs`, `tools/library-agent.mjs`; open-ba `tools/lib.mjs`; open-silk `tools/tim-loi.mjs`). Truy vấn 中文 không khớp gì. `aliases` của Silk có công bố nhưng không bộ tìm kiếm nào đọc, và Silk Index không mang chúng.
2. **Danh mục KPI nằm ở bizcity-platform.** 59 chỉ số, gồm AD01–AD12, ở `docs/standard/metrics/opensilk-agent-adoption.json`, kiểm bằng `tools/scoreboard-check.mjs`. opensilk-growth chỉ giữ giá trị đo. **Mọi chỉ số AD đang UNKNOWN.**
3. **Không repo nào chứa GA4.** open-hub gỡ mọi script không nằm trong danh sách giữ, nên 258 lượt xem / 30 phút được thu bởi thứ ngoài các repo (Site Kit, Cloudflare hoặc theme). Phải xác định đường thu trước khi thêm sự kiện.
4. **Không telemetry là quyết định đang có hiệu lực.** ADR-001 §2.2 mục 6: tăng trưởng chỉ đo từ số liệu công khai, tổng hợp. tracking-open-library chỉ cho REST GET (AGENTS.md luật 12). Đếm lượt bấm trên website và đếm lượt agent gọi API cần chủ quyết (ADR-002 đề xuất ở [Lộ trình](DISCOVERY-TO-ADOPTION-ROADMAP.vi.md#quyết-định-của-chủ)).
5. **Trang symbol chỉ có một lời kêu gọi.** Lối ra duy nhất là link mã nguồn GitHub ghim theo SHA; không có sao chép, prompt, skill, báo lỗi hay đóng góp, và trang không có JavaScript.

## Kết luận theo lane

- **Lane 1 — Phân loại lưu lượng:** có danh sách bot dùng để viết robots.txt (open-hub `class-open-hub-seo.php:26-27`), chưa có bộ phân loại, chưa xác minh crawler, chưa thu GA4 / Search Console / log máy chủ, GitHub Traffic chỉ chép tay. ⇒ dùng lại danh sách bot, thêm bộ phân loại thuần và bộ gom GitHub Traffic.
- **Lane 2 — Trang symbol:** đường dẫn, nội dung, xác minh, lịch sử phiên bản đã có; thiếu toàn bộ nút hành động, lỗi đã biết, hreflang trên trang symbol, JSON-LD kiểu mã nguồn, ngôn ngữ trong sitemap. Thư viện đang ở open-silk 0.9.9 (3846 symbol) trong khi lõi đã 0.9.16. ⇒ mở rộng một mẫu duy nhất, không sửa tay trang nào.
- **Lane 3 — Bảng điểm:** danh mục + máy kiểm + bộ dựng đã có, chặn số giả; thiếu nhóm DE và CN, định nghĩa tử số / mẫu số, lịch sử hằng ngày, job hằng ngày; con số 59 bị ghi cứng. ⇒ mở rộng danh mục có sẵn, không tạo bảng điểm thứ hai.
- **North Star:** bộ chạy benchmark, sáu bài (B01–B06), tối thiểu 5 lượt / nhánh, đếm token đã có; thiếu nhánh AgentLess, đo lựa chọn tự động, bộ truy vấn vàng, năm bài mới. AgentLess Skill không dẫn agent tới OpenSilk trên bài mới, nên điểm lựa chọn có thể thấp — vẫn công bố.
- **Vòng One Silk:** Sổ lỗi, Sổ bằng chứng, Trust Silk, biên nhận dùng lại (băm, ai cũng tính lại được), biên nhận agent có chữ ký cho repo đồng ý đã có; thiếu biên nhận mà repo bên ngoài tự nộp để chứng minh "commit Z kế thừa Silk / symbol Y". ⇒ nối hai đường có sẵn.
- **Lane 4 — Tiếng Trung:** thông điệp, bộ sinh README, sổ đăng ký, lược đồ GEO đều chỉ có `{en, vi}`; bộ sinh coi mọi ngôn ngữ khác `vi` là tiếng Anh; chưa có cổng phát hiện bản dịch lệch. ⇒ mở rộng thành một hợp đồng ba ngôn ngữ.

## Chưa rà

Cách GA4 được gắn vào bizcity.vn, quyền Search Console, thời gian giữ log máy chủ / CDN, và Cloudflare có gắn nhãn bot sẵn hay không. Các mục này giữ **UNKNOWN** ở [Bảng điểm](DISCOVERY-TO-ADOPTION-SCOREBOARD.vi.md) cho tới khi chủ cấp quyền hoặc bản xuất.
