# Từ được tìm thấy đến được dùng — lộ trình

<!-- [2026-12-27 06:36 PM Johnny Chu - Chu Hoàng Anh] D2A-1 — bản tiếng Việt của lộ trình -->

[English](DISCOVERY-TO-ADOPTION-ROADMAP.md) · **Tiếng Việt**

Mục tiêu: để mọi AI agent tìm thấy, hiểu, dùng lại và kế thừa OpenSilk — **được tìm thấy → được dùng → được kế thừa có kiểm chứng**. Dựa trên [bảng rà soát](DISCOVERY-TO-ADOPTION-AUDIT.vi.md); chỉ số ở [Bảng điểm](DISCOVERY-TO-ADOPTION-SCOREBOARD.vi.md).

## Hợp đồng chung (chốt trước khi các lane chạy song song)

1. **Một danh mục, một bảng điểm.** Chỉ số mới vào `bizcity-platform/docs/standard/metrics/opensilk-agent-adoption.json` (nhóm `DE`, `CN`); giá trị vào `registry/scoreboard-actuals.json`; lịch sử vào `reports/history/`.
2. **Một tài sản, một định danh.** Mã Silk (`owner/repo:id`) và mã symbol không đổi theo ngôn ngữ; ngôn ngữ chỉ là cách trình bày và bí danh truy vấn.
3. **Một bộ từ phân loại lưu lượng.** Tám lớp — `human`, `search_crawler`, `ai_search_crawler`, `ai_user_retrieval`, `training_crawler`, `agent_api`, `internal_ci`, `unknown` — định nghĩa một lần ở `automation/lib/traffic-class.mjs`. Lớp khác `unknown` phải có luật khớp; xác minh (dải IP / DNS ngược) nâng `claimed` lên `verified`.
4. **Chỉ số tổng hợp.** Không lưu IP, mã người dùng, cookie hay nội dung truy vấn cùng với số đếm.
5. **Ngôn ngữ:** `en` (chính), `vi`, `zh-CN`, chung một hợp đồng bản địa hoá.

## Lane và người phụ trách

| Lane | Repo thay đổi | Giữ |
| --- | --- | --- |
| 1 — Phân loại lưu lượng | opensilk-growth; tracking-open-library + open-hub (sau ADR-002) | DE01–DE06 |
| 2 — Mỗi symbol là một lối vào | tracking-open-library, open-hub | nút hành động, canonical, sitemap |
| 3 — Bảng điểm | bizcity-platform (danh mục), opensilk-growth (dựng, lịch sử, CI) | định nghĩa DE / CN, job hằng ngày |
| 4 — Tiếng Trung | opensilk-growth, open-silk, bizcity-platform + open-ba (tìm kiếm CJK) | CN01–CN10 |
| North Star | opensilk-benchmarks, agentless-skill | AD11, CN07 |

## Thứ tự

**P0 — an toàn, không đụng production:** bảng rà soát, lộ trình, định nghĩa bảng điểm; bộ gom GitHub Traffic có lịch sử quá 14 ngày; bộ phân loại 8 lớp có test; zh-CN trong hợp đồng bản địa hoá; cổng phát hiện bản dịch lệch; `README.zh-CN.md` của open-silk; cụm từ khoá tiếng Trung.

**P1 — mở rộng mã dùng chung, lane chủ duyệt:** bộ tách từ nhận CJK ở bốn nơi tìm kiếm; từ đồng nghĩa và truy vấn vàng tiếng Trung; nhóm `DE`, `CN` và trường mức bằng chứng trong danh mục; khối nút hành động trên trang symbol (Copy Import, Copy AI Prompt, AgentLess Skill, Silk liên quan, Bằng chứng tin cậy, Báo lỗi, Đóng góp); làm mới thư viện lên bản lõi hiện tại; biên nhận dùng lại tự nguyện cho repo bên ngoài; nhánh AgentLess, đo lựa chọn tự động và năm bài mới trong benchmark; zh-CN cho AgentLess Skill và nhãn Open BA.

**P2 — cần chủ hoặc production:** bộ đếm trên website (ADR-002); gom log máy chủ / CDN và xác minh crawler; bản xuất GA4 và Search Console; trang zh-CN trên bizcity.vn; phân phối tới cộng đồng tiếng Trung (Gitee, CSDN, Juejin, Zhihu — từng kênh, có duyệt, GitHub vẫn là nguồn sự thật); chạy đánh giá ba nhánh đủ ≥ 5 lượt / nhánh.

## Đánh giá North Star

Ba nhánh trên cùng model, bài, tiêu chí nghiệm thu: A `baseline` (không OpenSilk), D `discovery` (prompt gốc, quyền tìm kiếm như nhau và được ghi lại), `agentless` (AgentLess Skill ghim theo tag và commit). Đo tỷ lệ tự chọn (AD11), tỷ lệ dùng lại có kiểm chứng, tỷ lệ hoàn thành, token, thời gian tới kết quả được chấp nhận, tỷ lệ qua cổng tin cậy. Tối thiểu 5 lượt mỗi nhánh trước khi công bố, lượt hỏng vẫn tính vào mẫu số, kết quả bất lợi vẫn công bố.

## Quyết định của chủ

| # | Quyết định | Vì sao cần | Đề xuất |
| --- | --- | --- | --- |
| Q-D2A-1 | **ADR-002 — đo trên website:** cho phép bộ đếm tổng hợp trên bizcity.vn cho lượt bấm sang GitHub và lượt gọi API của agent? | ADR-001 chỉ cho đo từ số liệu công khai; tracking-open-library chỉ cho REST GET | đếm theo ngày × loại trang × lớp lưu lượng; không IP, cookie, mã người dùng, nội dung truy vấn; qua chuyển hướng GET hoặc sự kiện GA4; có công tắc tắt |
| Q-D2A-2 | Quyền đọc bản xuất GA4 và Search Console | DE01, DE04, AD04, CN02, CN03 | chỉ đọc, lưu riêng; chỉ commit số tổng hợp |
| Q-D2A-3 | Bật zh-CN trong Transposh trên bizcity.vn | trang và hreflang tiếng Trung | sau khi P0-6 và P1-1 xong |
| Q-D2A-4 | Kênh tiếng Trung (Gitee, CSDN, Juejin, Zhihu) | hành động ra bên ngoài | từng kênh, duyệt bản nháp trước |
| Q-D2A-5 | Ngân sách model cho đánh giá ba nhánh | ≥ 5 lượt × 3 nhánh × số bài | bắt đầu với B01 và B02 |
| Q-D2A-6 | Secret `TRAFFIC_TOKEN` cho job hằng ngày | lịch sử GitHub Traffic quá 14 ngày | token chỉ đọc traffic của các repo đã đăng ký |
