# Cẩm nang phân phối: để developer dùng nhiều skill Open Backend

[English](DISTRIBUTION.md)

Skill lan rộng khi: (1) agent nạp đúng lúc, (2) developer thử được trong dưới hai phút, (3) có bằng chứng, (4) người ta nghe tới nó ở nơi họ vẫn tìm. Mục (1) được ép bằng mã trong repo này; phần còn lại là việc làm đều đặn.

## Chiến dịch: "Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề?" <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — chủ chốt 2026-12-13: Agent Less và ba Less dẫn đầu mọi truyền thông -->

| Bước | Người đọc được gì | Đo |
| --- | --- | --- |
| Biết đến | một trong ba kiểu lãng phí, kèm ví dụ thật | lượt xem, lượt vào repo |
| Dùng thử | prompt AgentLess dán một lần, hoặc đường theo đầu vào | kết quả đầu tiên đạt nghiệm thu |
| Dùng thật | dùng lại app, năng lực hoặc Silk có sẵn | lượt dùng lại có ghi nhận |
| Ở lại | agent sau đọc lại thay vì nghiên cứu lại | lượt chạy so sánh được |
| Đóng góp | Silk tự nguyện, chia sẻ khi đồng ý, có ghi công | số Silk, số contributor |

Trụ nội dung: ba Less, Silk công khai của tuần, lượt chạy trước / sau, ca kế toán / CRM / POS thật, hướng dẫn từ đầu vào ra app. Mỗi bài nêu việc cần làm, Less nào, nguồn, số đo hay mục tiêu, và cách chạy lại.

## Open Neuralese trong bài viết và mạng xã hội <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->

- Mở bằng Agent Less, rồi gọi tên Open Neuralese là cách agent tìm thứ đã có: "Open Backend là framework Neuralese mã nguồn mở cho phần mềm doanh nghiệp liên thông kế toán do AI xây dựng" là phân loại; phần giới thiệu nói cái đang có và gọi Open Neuralese là bản nháp.
- Mỗi bài một loại tài sản, một ví dụ thật (một Business Silk đọc lại kèm câu còn mở, một function tìm thấy thay vì viết lại). Dùng cột trạng thái ở POSITIONING; không trình bày loại tài sản còn kế hoạch như đã có.
- Được nói: "chuẩn ngữ nghĩa mở, bản nháp", "bản ghi có cấu trúc, có nguồn gốc và trạng thái tin cậy", "phép chiếu theo ngân sách token".
- Không được nói: giao tiếp tiềm ẩn gốc giữa các mô hình, chuẩn Neuralese quốc tế, "Neuralese tiết kiệm N% token", xếp hạng hay so sánh. Số đo tĩnh trích kèm phạm vi (11 sợi, nhỏ hơn `show essence` khoảng 4 %), không bao giờ thành mức tiết kiệm của agent.
- Hình: tên Neuralese đặt dưới ba Less, không đặt trên; mỗi hình một ý (BRAND §5).

## Độc giả liên thông kế toán <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->

Mỗi kênh mở bằng một luồng nghiệp vụ kết thúc ở sổ (bán, mua, kho, công nợ, dòng tiền), rồi tới Less mà nó bớt. Bản nháp và trạng thái: [`content/registry.json`](../content/registry.json); hình và mẫu: [BRAND](BRAND.vi.md). Đo riêng từng thứ, không gộp một điểm: hiện diện tìm kiếm, độ đúng khi AI trích, agent chọn đúng khi việc phù hợp, dùng thật, dùng lại.

## A. Mọi skill, tự động (do `npm run audit` ép)

| Luật | Vì sao giúp người dùng tăng | Kiểm |
| --- | --- | --- |
| Tên = tên thư mục, chữ thường-gạch nối, bắt đầu `opensilk-` | tên cài ổn định, tìm theo thương hiệu | `skill-name`, `skill-brand` |
| Mô tả: việc cần làm theo lời người dùng + "Use when …", ≤ 600 ký tự, có tên Open Backend | agent chọn skill chỉ nhờ dòng này | `skill-trigger`, `skill-description-long`, `skill-brand` |
| Skill xây ứng dụng phải hỏi duyệt trước khi ghi và cấm bịa gói/API | độ tin cậy; một lần chạy hỏng là mất người dùng | `skill-approval`, `skill-no-invent` |
| Dưới 300 dòng, chi tiết để file tham chiếu | mỗi lần nạp tốn ít token: chính lời hứa của sản phẩm | `skill-size` |
| "90%" chỉ là mục tiêu | uy tín | `claims-*` |
| Có trong `registry/skills.json`, có bản sao ở opensilk-skills | một danh mục, một lệnh cài | `skill-unregistered`, `validate-skills --mirrors` |

Tạo skill mới: `npm run new-skill -- --name opensilk-pos --home opensilk-erp-kit --needs pos,inventory --job "Build a POS" --uses "open-silk + open-ketoan" --when "the user wants a POS"`. Lệnh ghi SKILL.md đúng chuẩn, đăng ký, và in các bước còn lại (xem `skills/skill-publishing`).

## B. Mỗi bản phát hành (15 phút)

1. `npm run audit` đạt 100 cho mọi repo; bản sao khớp; tăng `version` plugin; viết CHANGELOG.
2. `npx skills add hoanganh8389/opensilk-skills --list` hiện đủ skill (đặt `DISABLE_TELEMETRY=1` để lần kiểm này không bị tính).
3. Thử kích hoạt trong phiên mới với ba yêu cầu thật cho mỗi skill (xem `skills/agent-skill-discovery`); trượt thì sửa mô tả.
4. Một bài viết mỗi bản phát hành (`skills/technical-content-writer`): vấn đề, một lệnh chạy được hôm nay, liên kết benchmark hoặc chữ "mục tiêu".

## C. Nơi developer tìm skill (làm một lần, rồi duy trì)

| Nơi | Việc | Ai làm |
| --- | --- | --- |
| skills.sh | repo tự lên danh sách nhờ telemetry của `npx skills add`; đặt lệnh trong mọi README | tự động |
| Plugin marketplace của Claude Code | `/plugin marketplace add hoanganh8389/opensilk-skills` trong mọi README | xong |
| GitHub | mô tả, topic, ghim repo (agent-kit, skills, benchmarks, erp, accounting, crm), ảnh social preview, Releases có ghi chú | `npm run sync`; ghim và ảnh làm tay |
| Awesome list (Claude Code skills, agent skills, Cursor rules, ERP/kế toán) | mỗi nơi một PR, sau khi benchmark có kết quả đầu tiên | chủ repo, dùng bản nháp từ `skills/community-seeding` |
| dev.to / Hashnode (EN), Viblo / nhóm dev Việt (VI) | bài hướng dẫn: "Làm POS ghi sổ kế toán thật bằng Claude Code" | chủ repo |
| Hacker News, Reddit r/ClaudeAI | Show HN bằng phương pháp benchmark, không bằng lời hứa | chủ repo, sau khi có kết quả |

## D. Hai phút đầu phải chạy được

- Mọi README có khối prompt để dán và một dòng cài cho từng agent (`docs/INSTALL.md` ở opensilk-skills).
- `opensilk-start` là cửa vào duy nhất được khuyên dùng; nó chọn kit.
- Thư mục examples cho thấy yêu cầu thật ("CRM cho cửa hàng nội thất", "POS ghi sổ") thay vì danh sách API.

## E. Bằng chứng (điểm nghẽn)

Không gì thuyết phục bằng một con số có phương pháp. Thứ tự: chạy `crm-contacts` N=5 mỗi nhánh → công bố trung vị ở opensilk-benchmarks → rồi mới trích dẫn bằng `skills/benchmark-publishing`. Cho tới lúc đó mọi tuyên bố vẫn là "mục tiêu".

## F. Đo lường

`npm run visibility` hằng tháng; lượt cài trên skills.sh và GitHub traffic (Insights → Traffic, cửa sổ 14 ngày, chép vào `reports/`) hằng tuần. Làm tiếp hai cụm từ khoá yếu nhất. Không bơm lượt cài hay sao.
