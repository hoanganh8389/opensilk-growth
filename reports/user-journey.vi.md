# Bảng điểm hành trình người dùng bizcity.vn

[English summary](user-journey.md) · dữ liệu: [user-journey.json](user-journey.json) · nguồn: `registry/user-journey.json` · bản cho AI đọc: https://bizcity.vn/bang-diem.md

Biến bizcity.vn từ một website giới thiệu hệ sinh thái mã nguồn mở thành nơi bất kỳ ai cũng có thể học, thử, tự xây dựng và làm chủ phần mềm doanh nghiệp của mình với AI.

**71 / 100** ngày 2026-12-31 (ước tính ban đầu 51; lần đo đầu 44; đạt khi từ 95 điểm và mọi cổng đều đạt). Đã chấm 20/20 tiêu chí; đã thử với người dùng thật: 0. Cổng còn mở: G3, G4, G6.

Điểm này đo một người mới tự đi được tới đâu. Nó không phải điểm kỹ thuật, Trust hay adoption và không cộng với các điểm đó.

## Thang điểm

- **0**: Không có hoặc không tìm được
- **1**: Chỉ có nhắc tới hoặc chỗ giữ sẵn
- **2**: Có đường đi một phần, còn vướng bước lớn hoặc chưa rõ
- **3**: Thông tin và luồng khá rõ, còn thiếu bằng chứng hoặc độ phủ
- **4**: Đường đi đầy đủ, nút đúng, tự phục vụ được phần lớn, còn chờ kiểm từ đầu tới cuối
- **5**: Đạt điều kiện của tiêu chí, kiểm lại được và người dùng mục tiêu làm được

## 20 tiêu chí

| Mã | Tiêu chí | Ước tính | Hiện tại | Cách kiểm | Đã thấy | Còn thiếu | Điều kiện 5 điểm | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U01 | Hiểu định vị | 3 | 3 | đọc trang | Trang chủ có một H1, câu định vị, hai nút chính và ba ứng dụng theo nhu cầu. | Chưa hỏi 5 người mới sau 15 giây. | Trong 15 giây, >=4/5 người mới giải thích đúng Bizcity, nền Open Backend, app và bước tiếp theo | [/](https://bizcity.vn/) |
| U02 | Tìm giải pháp phù hợp | 4 | 4 | đo trên site | Sau bản 2.21.0: tìm theo việc trả đúng 10/10 truy vấn mẫu, gõ không dấu vẫn ra. Ô tìm có ở trang chủ và /huong-dan/. Menu tới đúng ứng dụng trong 2 lần bấm. | Chưa đo bằng người dùng thật: tới đúng chỗ trong 60 giây. | Từ search hoặc homepage tới đúng app/module/case <=2 lần bấm hoặc <=60s; 10 truy vấn nhiệm vụ kiểm được | [2026-12-30-after-2.21.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-after-2.21.0.json) |
| U03 | Biết chức năng và bản nào dùng được | 3 | 4 | đo trên site | 33 module có bản, ngày, trạng thái và liên kết mã nguồn; /san-pham/ có bảng phiên bản; /chon-ban/ nói bản nào chưa nên dùng. | Bản và ngày phát hành cho các ứng dụng chưa phát hành. | 100% app/nhóm/module cards có scope, status, version, ngày/evidence, phân biệt preview/production | [/danh-muc-module/](https://bizcity.vn/danh-muc-module/), [/chon-ban/](https://bizcity.vn/chon-ban/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U04 | Mở và thao tác demo | 2 | 4 | đo trên site | Open Cake (giao diện thật, dữ liệu mẫu) và quầy bán mô phỏng Open Kiot thử được ngay trên trang, không cần tài khoản; đã bấm lại cả hai bài trên trang thật. | Tài khoản chỉ xem cho Open Kế Toán; bản thử Open Kiot thật. | Mỗi app có CTA demo đúng loại, in-browser <=2 click, không đòi tài khoản khi read-only preview; writable sandbox tạo rõ ràng từ CTA | [/demo-open-cake/](https://bizcity.vn/demo-open-cake/), [/demo-open-kiot/](https://bizcity.vn/demo-open-kiot/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U05 | Tự cài repo | 3 | 4 | đo trên site | Hướng dẫn cài ghim bản 0.6.1, có kiểm trước, kiểm sau, lỗi hay gặp, lùi bản; đã cài sạch trên máy thử. | Biên bản cài sạch Open Cake, Open Kiot; người ngoài đội cài thử. | Quickstart cho app đủ điều kiện: preflight, version pinned, copy command, healthcheck, lỗi/rollback; log cài sạch được kiểm | [/tu-cai-dat/](https://bizcity.vn/tu-cai-dat/), [github.com/hoanganh8389/open-hub/blob/main/docs/bien-ban/cai-dat.md](https://github.com/hoanganh8389/open-hub/blob/main/docs/bien-ban/cai-dat.md), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U06 | Kết quả đầu tiên | 2 | 4 | đo trên site | Mỗi ứng dụng có bài làm theo với kết quả phải thấy và số để so, dùng dữ liệu mẫu. | Đo thời gian với người mới; chưa ai ngoài đội làm thử. | Từng app có bài thực hành 5–15 phút (mục tiêu), input→output được quan sát, chỉ dẫn nếu lỗi, không nhập dữ liệu thật | [/bai-thuc-hanh/](https://bizcity.vn/bai-thuc-hanh/), [/demo-open-cake/](https://bizcity.vn/demo-open-cake/), [/demo-open-kiot/](https://bizcity.vn/demo-open-kiot/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U07 | Học sử dụng | 2 | 3 | đo trên site | 16 bài có ảnh thật, vai trò, bản và kết quả. Cả 16 bài làm trong Open Kế Toán. | Năm bài cho riêng Open Kiot và năm bài cho riêng Open Cake. | Mỗi app tối thiểu 5 bài ưu tiên có ảnh/video thật, bước làm, role, outcome, version; hướng dẫn theo việc, không placeholder | [/bai-thuc-hanh/](https://bizcity.vn/bai-thuc-hanh/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U08 | Tra nghiệp vụ Open BA | 3 | 4 | đo trên site | Thư viện tìm được có dấu và không dấu, lọc theo ứng dụng, việc, vai trò, ngành, module, trạng thái. | Người làm nghiệp vụ rà bài và ngày rà. | Tìm kiếm alias tiếng Việt/không dấu; filter theo app, domain, module, ngành, role, trạng thái; bài đủ nguồn và ngày | [/nghiep-vu/](https://bizcity.vn/nghiep-vu/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U09 | Tìm tình huống | 3 | 4 | đo trên site | Mỗi mảng kế toán, bán hàng, CRM có 5 tình huống với dữ liệu mẫu, kết quả phải thấy và liên kết tới bài. | Kế toán và quản lý cửa hàng rà 15 tình huống. | Từng app >=5 case ưu tiên được review, có bối cảnh, dữ liệu giả lập, xử lý, kỳ vọng, link BA/module và test | [/tinh-huong/](https://bizcity.vn/tinh-huong/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U10 | Thử nghiệm độc lập | 2 | 3 | đo trên site | Bản thử Open Cake và quầy mô phỏng chạy trong trình duyệt, có đặt lại; quầy tự xoá sau 24 giờ. Demo Open Kế Toán vẫn dùng chung. | Môi trường cách ly cho từng người thử ở Open Kế Toán. | Mẫu data/import kèm môi trường cô lập, reset, TTL, quota, clear label demo; test không ghi production | [/demo-open-kiot/](https://bizcity.vn/demo-open-kiot/), [/demo-open-cake/](https://bizcity.vn/demo-open-cake/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U11 | Test, nghiệm thu | 2 | 3 | đo trên site | Checklist 22 việc cho Open Kế Toán 0.6.1, có kết quả thật, kiểm quyền và cách ly đơn vị. | Checklist và lượt kiểm cho Open Kiot, Open Cake. | Mỗi app/case ưu tiên có checklist và test thật, pass/fail/not run, version, đầu vào expected/actual; test permission/isolation khi phù hợp | [/nghiem-thu/](https://bizcity.vn/nghiem-thu/), [github.com/hoanganh8389/open-hub/blob/main/docs/nghiem-thu/open-ke-toan-0.6.1.md](https://github.com/hoanganh8389/open-hub/blob/main/docs/nghiem-thu/open-ke-toan-0.6.1.md), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U12 | Chọn skill AI | 3 | 4 | đo trên site | Chọn prompt theo thứ đang có: ý tưởng, Excel, tài liệu, ảnh màn hình, HTML, kho mã; có điều kiện cần và cách quay lại. | Ví dụ đầu ra cho từng cách bắt đầu. | Landing lựa chọn theo đầu vào: ý tưởng, Excel, tài liệu, screenshot, HTML, repo; có ví dụ, prerequisite, version, lối quay lại | [/prompt/](https://bizcity.vn/prompt/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U13 | Copy prompt thực thi | 2 | 3 | đo trên site | 15 prompt ghim nguồn, có ràng buộc và kết quả phải thấy: 8 đã chạy đạt, 3 đạt một phần, 4 chưa chạy. | Chạy đạt cả 15 prompt. | Từng app/module/case/skill ưu tiên có prompt chạy được, chọn AI, nguồn pinned, ràng buộc và expected output; test bằng agent thật | [/prompt/](https://bizcity.vn/prompt/), [github.com/hoanganh8389/open-hub/blob/main/docs/prompt/BIEN-BAN.md](https://github.com/hoanganh8389/open-hub/blob/main/docs/prompt/BIEN-BAN.md), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U14 | Chọn module | 3 | 4 | đo trên site | Danh mục 33 module lấy từ manifest, lọc theo ứng dụng, bản, trạng thái, cách cài; xem màn hình, quyền, phụ thuộc. | Bằng chứng kiểm cho từng module. | Catalog đủ nhóm map module manifest thật; lọc app/version/status/compatibility/install mode; xem dependency, UI, quyền, contracts, evidence | [/danh-muc-module/](https://bizcity.vn/danh-muc-module/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U15 | Yêu cầu bổ sung | 2 | 3 | đo trên site | Form yêu cầu nghiệp vụ có mã theo dõi, tiêu chí xong và prompt làm tiếp đã lên trang. Chưa gửi thử trên trang thật. | Gửi thử một yêu cầu trên trang thật và tra lại bằng mã. | Form mô tả nghiệp vụ phổ thông → ticket có issue ID, scope/acceptance criteria; luồng công khai hợp lý, bảo vệ dữ liệu; copy prompt làm tiếp | [/yeu-cau/](https://bizcity.vn/yeu-cau/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U16 | Tích hợp, mở rộng | 2 | 4 | đo trên site | Năm cách tích hợp có mẫu, quyền của khoá, lỗi hay gặp; đã chạy trên bản cài thử 0.6.1. | Webhook và liên thông thật với Open Kiot, Open Cake. | Integration recipes có sample/sandbox, version, tenant/scope/contract, flow + failure modes; chỉ ghi “đã kết nối” khi E2E verified | [/tich-hop/](https://bizcity.vn/tich-hop/), [github.com/hoanganh8389/open-hub/blob/main/docs/bien-ban/tich-hop-0.6.1.md](https://github.com/hoanganh8389/open-hub/blob/main/docs/bien-ban/tich-hop-0.6.1.md), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U17 | Vận hành thật | 2 | 4 | đo trên site | 11 việc trước khi chạy thật; sao lưu, khôi phục, nâng, lùi bản, mật khẩu, phân quyền đã chạy trên máy thử. | HTTPS, khôi phục sang máy khác, một đơn vị thật nghiệm thu. | Checklist dữ liệu, backup/restore, bảo mật, quyền, nâng cấp, UAT, triển khai/rollback, support, chi phí; test quy trình | [/van-hanh/](https://bizcity.vn/van-hanh/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U18 | Tin cậy và chi phí rõ | 3 | 4 | đo trên site | Bảng chi phí tách phần mềm, máy chủ, Zalo và AI, dịch vụ ngoài, triển khai, hỗ trợ; Open CRM 0đ và khoá 1API có phí ghi thống nhất. | Giá đám mây và gói hỗ trợ. | Claim được dẫn nguồn, ngày/scope; license/chi phí hạ tầng/AI/hỗ trợ phân rõ; giới hạn, roadmap, evidence và security không lẫn | [/bang-gia/](https://bizcity.vn/bang-gia/), [/van-hanh/](https://bizcity.vn/van-hanh/), [2026-12-31-after-2.24.0.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-31-after-2.24.0.json) |
| U19 | Tư vấn, hỗ trợ | 3 | 3 | đọc trang | Liên hệ, hotline, form và nơi báo lỗi tìm được trong 2 lần bấm. Chưa gửi thử form. | Gửi thử trên staging, có biên nhận; checklist phù hợp. | Lead path <=2 click theo use case, kèm FAQ/fit checklist, contact đã test/receipt; không ép đăng ký trước xem info | [/lien-he/](https://bizcity.vn/lien-he/) |
| U20 | Ngôn ngữ, hành trình thống nhất | 2 | 2 | đo trên site | 119 trang trả 200, một H1, có canonical và mô tả; không liên kết hỏng với khách Việt. Khách tiếng Anh vào /marketplace/ gặp 404. Bản tiếng Anh mới dịch 12/82 trang, còn từ máy cũ dịch sai. /tu-cai-dat/ hiện một dấu ghi chú mã nguồn. | Dịch đủ, sửa từ sai, kiểm bàn phím và khả năng tiếp cận. | Navigation/header/footer/CTA/trial/install, VI/EN, status, canonical/alias consistent; không còn current-brand drift hoặc dead ends; mobile audit | [2026-12-30-baseline.json](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/evidence/user-journey/2026-12-30-baseline.json) |

## Theo vai trò

| Vai trò | Điểm | % | Câu hỏi chính | Nên viết | Tránh | Tiêu chí |
| --- | --- | --- | --- | --- | --- | --- |
| Marketing | 17/25 | 68 | 15s hiểu sản phẩm? search đúng từ nhu cầu? | “Tự làm phần mềm doanh nghiệp với AI, không bắt đầu từ số 0” | Đẩy Silk/ADR/contract lên headline; SEO nhồi từ | U01, U02, U03, U08, U20 |
| Business Analyst | 19/25 | 76 | Có đúng quy trình/tình huống của tôi? | “Xem cách xử lý công nợ theo hóa đơn”, “Thử luồng bán và trả hàng” | “Mọi nghiệp vụ đã hỗ trợ” chưa có evidence | U03, U07, U08, U09, U14 |
| Sales | 19/25 | 76 | Demo đúng nhu cầu? hỗ trợ tiếp? | “Tự xem demo”, “Chọn bài thực hành”, “Gửi yêu cầu nghiệp vụ” | Đẩy người dùng qua nhiều trang/lead form trước khi xem | U03, U04, U06, U18, U19 |
| Người mới | 32/45 | 71 | Có dùng được không, bấm vào đâu? | “Thử bằng dữ liệu mẫu”, “Tự cài với AI”, “Xem từng bước” | “Run UAR/Trust SDK/manifest” khi chưa giải thích | U01, U02, U04, U05, U06, U07, U09, U10, U11 |
| CEO | 18/25 | 72 | Chi phí, rủi ro, dữ liệu, vận hành? | “Mã nguồn mở 0đ bản quyền; xem chi phí máy chủ, AI, triển khai” | “Miễn phí tất cả”, “Luôn đúng”, “Thay hoàn toàn SaaS trong 10 phút” | U03, U16, U17, U18, U20 |
| Vibe Coder | 24/35 | 69 | Chọn repo/skill, bắt đầu và test ra sao? | “Sao chép prompt cho Claude/Codex/Cursor”, “Kiểm tra trước khi dùng thật” | Dán 5 khối lệnh không giải thích, bắt tự học ERP | U05, U10, U11, U12, U13, U15, U16 |

## Theo sản phẩm

Ô ghi "đo / ước tính". Dấu — là chưa kiểm chứng, không phải 0.

| Hành trình | Open Kế Toán | Open Kiot | Open Cake |
| --- | --- | --- | --- |
| Tìm thấy | — / 4 | — / 4 | — / 4 |
| Hiểu và biết trạng thái | 4 / 4 | 3 / 3 | 3 / 3 |
| Demo | 3 / 2 | 1 / 1 | 1 / 1 |
| Cài repo | 3 / 3 | 1 / 1 | 2 / 2 |
| Học | 3 / 3 | 3 / 3 | 2 / 3 |
| Tình huống | 3 / 3 | 3 / 3 | 3 / 3 |
| Thử nghiệm, test | — / 2 | — / 1 | — / 1 |
| Yêu cầu / tùy biến | — / 2 | — / 2 | — / 2 |
| Liên thông | — / 3 | — / 2 | — / 2 |
| Tổng phần đã đo | 16/25 | 11/25 | 11/25 |
| Trạng thái | Bản ổn định 0.6.1; bản thử 0.7.0-rc.1. | Đang phát triển, chưa có bản phát hành. Bán tại quầy dùng được trong Open Kế Toán 0.6.1. | Bản thử 0.1.0, dữ liệu giả lập. |
| Bài demo chuẩn | nhập một chứng từ mua/bán → xem đối chiếu tồn kho/công nợ → truy từ báo cáo về chứng từ → thử điều chỉnh hợp lệ. Kiểm expected/actual và số liệu cân đối. Phạm vi, accounting rules và version lấy thực tế repo. | tạo giỏ hàng → thanh toán bằng phương thức giả lập → trả hàng/chốt ca → xem chênh lệch → xem bước kế toán nhận/chờ ghi. Nếu luồng Store Day/standalone chưa đủ evidence, ghi rõ “mô phỏng/chưa tích hợp”, dùng bản POS hiện hữu đúng nhãn; không đẩy thanh toán thật hoặc sổ thật. | thêm khách → ghi hoạt động chăm sóc → chuyển yêu cầu mua → theo dõi khách/đơn/nợ nếu đã có API. Preview mock data thì ghi ngay từ đầu. Không đòi kết nối Zalo/khách thật chỉ để xem. |

## Cổng bắt buộc

| Cổng | Điều kiện | Trạng thái | Đã thấy |
| --- | --- | --- | --- |
| G1 | Không có liên kết hay nút quan trọng nào chết hoặc dẫn sai trạng thái | đạt | 152 trang trả 200; 400/407 liên kết sống ngay lần đầu, 7 liên kết quá giờ mở lại đều trả 200. |
| G2 | Không quảng cáo demo thao tác được khi chỉ có màn đăng nhập | đạt | Bản thử Open Cake ghi dữ liệu mẫu, quầy Open Kiot ghi mô phỏng, demo kế toán có sẵn tài khoản. |
| G3 | Không có tuyên bố thiếu bằng chứng | chưa chạy | Đã gỡ câu "15 phút" chưa có số đo. Chưa rà lại toàn bộ câu chữ trên 119 trang. |
| G4 | Không lộ dữ liệu riêng tư hoặc dữ liệu thật | chưa chạy | Mới đọc HTML công khai của 119 trang; chưa kiểm sau đăng nhập. |
| G5 | Mọi ứng dụng và module quan trọng có phiên bản, trạng thái, bằng chứng hoặc ghi rõ chưa biết | đạt | 33 module có bản, trạng thái, ngày và liên kết mã nguồn. |
| G6 | Không vượt cổng đăng nhập, đơn vị, kế toán | chưa chạy | Chưa kiểm ở bản chạy. |
| G7 | Canonical, đường dẫn cũ và phép chiếu không hỏng | đạt | 152/152 trang có canonical và trả 200. |
| G8 | Không triển khai ngoài quyền | đạt | Chủ tự triển khai; agent chỉ đóng gói và mở PR. |

## Thử với người dùng

| Mã | Việc phải làm được | Mục tiêu | Trạng thái | Kết quả |
| --- | --- | --- | --- | --- |
| T01 | Xem homepage, nói Bizcity/Open Backend giúp gì, chọn đúng bước | 4/5 người đúng >=3/4 câu sau 15 giây | chưa chạy | — |
| T02 | Tìm “phần mềm kế toán mã nguồn mở”, “quản lý bán hàng”, “CRM”, “kho”, “chốt ca lệch tiền két” | >=90% tìm đúng route/result trong 60s | chưa chạy | — |
| T03 | Truy cập demo mỗi app/preview từ landing | <=2 clicks; rõ dữ liệu mẫu, version, trạng thái | chưa chạy | — |
| T04 | Thực hiện bài mẫu 1 quy trình có data và output | >=80% hoàn thành không cần hỗ trợ; đo time P50/P90 | chưa chạy | — |
| T05 | Cài phiên bản hỗ trợ theo hướng dẫn AI | >=80% fresh installs thành công; logs + lỗi/khôi phục | chưa chạy | — |
| T06 | Tìm case/BA từ app và quay lại module/demo | <=3 clicks, đọc đúng rule, biết nguồn/version | chưa chạy | — |
| T07 | Tạo yêu cầu mới, copy prompt, chọn skill và giao agent | >=80% prompt chứa đủ source/scope/test/expected | chưa chạy | — |
| T08 | Chạy test và giải thích pass/fail; lỗi không bị che | 100% test có receipt/expected vs actual, NOT RUN riêng | chưa chạy | — |
| T09 | Chọn module tương thích, hiểu integration boundary | 100% nguồn/compatibility và docs; verified flow | chưa chạy | — |
| T10 | CEO hiểu giá, dữ liệu, vận hành, tìm hỗ trợ | >=80% có thể nêu đúng chi phí/giới hạn và next action | chưa chạy | — |

## KPI chuyển đổi

| Chỉ số | Giá trị | Ghi chú |
| --- | --- | --- |
| Lượt hiện và bấm từ tìm kiếm tự nhiên vào trang đích | chưa đo | — |
| Tỷ lệ tìm kiếm ra đúng kết quả | 10/10 | Đo bằng 10 truy vấn mẫu, không phải số liệu người dùng. |
| Người xem tới được trang một ứng dụng | chưa đo | — |
| demo_open → demo_start → first_task_completed | chưa đo | — |
| install_start → healthcheck_pass | chưa đo | — |
| guide_completed | chưa đo | — |
| skill_selected → prompt_copied → agent_task_verified | chưa đo | — |
| request_submitted → acknowledged | chưa đo | — |
| Tích hợp đã kiểm chứng | chưa đo | — |
| Người dùng quay lại | chưa đo | — |

## 17 việc

- Đợt 0: Đo baseline và xác định nguồn
- Đợt 1: Trọng tâm Open Kế Toán: demo, cài, học, trạng thái (mục tiêu 75 điểm)
- Đợt 2: Catalog, tình huống, skill, Open BA và prompt (mục tiêu 85 điểm)
- Đợt 3: Tích hợp, test, sẵn sàng vận hành, thử với người dùng (mục tiêu 95 điểm)

| Mã | Việc | Đợt | Lane | Tác động | Trạng thái | Tiếp theo |
| --- | --- | --- | --- | --- | --- | --- |
| J00 | Đo baseline độc lập | 0 | Growth, Web, Product, Tracking / Trust | tất cả | đang làm | Còn thiếu: đo bằng người dùng mới, bàn phím và khả năng tiếp cận, luồng sau đăng nhập, cài sạch. |
| J01 | Màn đầu và menu theo nhu cầu | 1 | Growth, Web | U01, U02, U20 | chưa làm | Chủ chốt 30/12/2026: giữ hero 29/12/2026. Còn thiếu: hỏi 5 người mới. |
| J02 | Khuôn trang ứng dụng thống nhất | 1 | Web, Product | U03, U04, U06, U07, U15, U16 | chưa làm | — |
| J03 | Demo cho khách | 1 | Product, Web | U04, U06, U10 | đang làm | Chủ chọn 30/12/2026: công bố tài khoản chung như README. Còn thiếu: tài khoản chỉ xem, cách ly dữ liệu, demo Open Kiot và Open Cake. |
| J04 | Hướng dẫn cài từng repo | 1 | Product, Web | U05, U06, U17 | chưa làm | — |
| J05 | Bài học sử dụng | 1 | Business / Open BA, Web, Product | U07, U08, U06 | chưa làm | — |
| J06 | Tìm và lọc trong Open BA | 2 | Business / Open BA, Tracking / Trust, Web | U08, U09, U02 | chưa làm | — |
| J07 | Tình huống kèm test | 2 | Business / Open BA, Product, Tracking / Trust | U09, U10, U11, U15 | chưa làm | — |
| J08 | Catalog module | 2 | Product, Tracking / Trust, Web | U14, U03, U16 | chưa làm | — |
| J09 | Tự làm với AI | 2 | Growth, Product, Web | U12, U13 | chưa làm | — |
| J10 | Prompt theo việc | 2 | Product, Business / Open BA | U13, U11, U15 | chưa làm | — |
| J11 | Form yêu cầu bổ sung | 2 | Sales, Business / Open BA, Web | U15, U19 | chưa làm | — |
| J12 | Kết nối phần mềm khác | 3 | Product, Tracking / Trust | U16, U11, U17 | chưa làm | — |
| J13 | Bộ kiểm thử | 3 | Product, Tracking / Trust | U10, U11, U18 | chưa làm | — |
| J14 | Hồ sơ cho CEO và Sales | 3 | Sales, Growth, Product | U17, U18, U19 | chưa làm | — |
| J15 | Ngôn ngữ, SEO, liên kết | 1 | Growth, Web, Tracking / Trust | U02, U20, U18 | đang làm | Chủ tạm dừng dịch 30/12/2026. Còn: rà câu chữ toàn site cho cổng G3. |
| J16 | Báo cáo trước và sau | 3 | Tracking / Trust, Growth, Web, Product | tất cả | chưa làm | — |

## Prompt master

Chép khối này trước prompt của từng việc.

```text
Bạn là Growth Lead + Product Manager + Business Analyst + Sales Enablement + CEO reviewer của Bizcity Open. Hãy đọc BIZCITY-OPEN-BACKEND-USER-JOURNEY-SCOREBOARD-CLAUDE.md và brief Open Backend First 29/12. Đứng vai người bình thường muốn dùng AI tự làm phần mềm doanh nghiệp, không phải reviewer nội bộ biết sẵn kiến trúc. Hãy đi từ nhu cầu → tìm app/module → hiểu → demo → học → cài → thử/test → vibe-code → triển khai → mở rộng → góp lại kinh nghiệm. Open Backend là trục nền tảng; Open Kế Toán, Open Kiot, Open Cake là app; module, Open BA, case, skills và trust evidence phải liên kết theo IDs/nguồn/version.

BƯỚC 1 RESEARCH: đọc AGENTS theo repo; fetch HEAD; kiểm route ownership, public site/staging fresh session; baseline từng U01–U20 theo rubric, page URL/screenshot, test method, source SHA/version, actual result. Không lấy điểm 51 làm kết quả đo của Claude. Xác minh app/manifest, market/trial/demos, tình trạng Kiot/Cake, scope và release thực. Phân biệt current/legacy, demo/mock/preview/stable/production. Lập kế hoạch theo J00–J16, priority, owner, dependency, estimated effort và target từng tiêu chí.

BƯỚC 2 IMPLEMENT: ưu tiên small wins cho Open Kế Toán (demo entry, app-page template, install prompt, 5 bài học + 5 case, copy prompt + test), rồi nhân sang Kiot/Cake đúng readiness. Tận dụng Growth/Tracking/Platform/Open BA/One Silk/Trust/VFER/UAR/contract standards hiện có; không dựng hệ thống dữ liệu thứ hai, không tăng runtime score vì có copy. Mỗi page dùng ngôn ngữ người dùng, một lợi ích và CTA rõ; không có claim không chứng minh. Ưu tiên mã nguồn được phép sử dụng, không sao chép UI độc quyền, không đưa secrets hay dữ liệu khách vào demo/prompt.

BƯỚC 3 VERIFY: kiểm CI + e2e theo repo, clean install và sandbox nếu có quyền; 5–10 người mới thực hiện các nhiệm vụ trong mục 8, đo click/time/success, log blocked/not run. Kiểm private access, auth, scope, tenant isolation, reset, no prod writes. Không nới security hoặc accounting gate để demo. Chạy desktop/mobile, VI/EN, keyboard, accessibility, link, status, source freshness, file metadata. Không push main/deploy nếu chưa có quyền; PR staged, deploy theo quy trình và smoke sau deploy. Nếu thiếu access, báo blocker/owner.

BƯỚC 4 REPORT: UJS before→after→delta, verified coverage, app/role views, evidence URLs/PR/commit, actual expected logs, blockers, next actions. Dùng scorecard cũ nơi phù hợp nhưng giữ UJS riêng. Tiêu chí 5 điểm phải có bằng chứng và điều kiện đạt; đích >=95/100 + hard gates, không làm dashboard “đẹp” để tạm tính tăng điểm. Báo rõ đã implement, staging-ready, deployed, verified live khác nhau.

Trước khi làm: đọc AGENTS và brief cũ, tìm owner source thật; repo hướng dẫn: opensilk-growth (canonical messaging/registry), open-hub/open-hub-core hoặc theme/plugin thực tế (web), tracking-open-library + bizcity-platform (projection), open-ba (business), open-backend và 3 app repos (runtime). Không đoán owner hoặc sửa production trực tiếp. Không dựng registry/framework mới. Các prompt dùng chung phần master phía dưới.
```

## Prompt từng việc

### J00 · Đo baseline độc lập

```text
Research production/staging VI/EN, desktop/mobile, fresh user không login; crawl CTA/link, theo 10 queries nhiệm vụ; trace owner file/template/route, HEAD, status/release, đo task time và click. Lập baseline UJS độc lập với evidence và blockers trước khi sửa.
```

**Nghiệm thu:** UJS baseline + screenshot + source inventory + gap/backlog/owners; unknown ghi rõ

### J01 · Màn đầu và menu theo nhu cầu

```text
Đổi first screen và menu theo nhu cầu người dùng, Open Backend vẫn trục; tối ưu copy bằng ngôn ngữ phổ thông, test 15s với 5 người ngoài dev, preserve URL/SEO/Hub.
```

**Nghiệm thu:** 4/5 hiểu và chỉ đúng bước; mobile/desktop; CTA có trạng thái

### J02 · Khuôn trang ứng dụng thống nhất

```text
Tạo template trang app thống nhất và điền ba app từ nguồn version/evidence. CTA theo stable/preview/roadmap, không lẫn Kiot/WordPress POS/Cake/CRM. Đặt bài demo, cài, học, test, yêu cầu, nối app trên cùng page.
```

**Nghiệm thu:** 3 app pages, mỗi CTA đi đúng đích; không claim sai

### J03 · Demo cho khách

```text
Audit liên kết “Xem demo” hiện dẫn form đăng nhập ERP. Thiết kế guest read-only hoặc guided sandbox cách ly tenant, sample data/reset/quota/expiry. Kiot/Cake preview được ghi nhãn; không bypass auth hay chia sẻ password chung.
```

**Nghiệm thu:** Browser fresh session <=2 click vào demo đúng loại; test isolation, không ghi prod; fallback video/screenshot thật nếu thiếu runtime

### J04 · Hướng dẫn cài từng repo

```text
Research từng repo và release. Tạo quickstart cài repo qua local/VPS/cloud đúng trạng thái, preflight, version pinned, lệnh copy, healthcheck, lỗi, rollback, first task. Tạo prompt cài với AI. Chạy fresh install thật trong môi trường cách ly khi có quyền.
```

**Nghiệm thu:** Logs theo OS/version, checklist, elapsed time thực, PASS/FAIL/NOT RUN; không hứa install 10 phút khi chưa đo

### J05 · Bài học sử dụng

```text
Tận dụng /nghiep-vu/ và /huong-dan/, sản xuất tối thiểu 5 bài ưu tiên mỗi app bằng UI thật, step-by-step, role, data mẫu, expected result, video/ảnh version thật. Không tạo bài placeholder hoặc screenshot giả.
```

**Nghiệm thu:** 15 bài có review BA + product; search theo việc và link back

### J06 · Tìm và lọc trong Open BA

```text
Chuẩn hóa Open BA topic route/index dựa trên projection/silk source: alias tiếng Việt, filter app/module/ngành/role, search từ vấn đề; list coverage có nguồn; chỉ công bố consented assets.
```

**Nghiệm thu:** 10 queries trả đúng top result; case → BA → module/app, no dead ends, freshness

### J07 · Tình huống kèm test

```text
Mở rộng /tinh-huong/ từ 9 ví dụ hiện có bằng mỗi app 5 case ưu tiên. Case đủ dữ liệu tổng hợp, result, demo action/test, prompt, rule/exception, BA/source và version. Nếu chưa triển khai thì đánh dấu roadmap/simulation.
```

**Nghiệm thu:** 15 case được review; ít nhất 1 task E2E thật cho mỗi app sẵn dùng; không gán minh họa cho DN thật

### J08 · Catalog module

```text
Chuyển 18 nhóm năng lực thành catalog có mapping manifest thật: status, ownership, app, scope, deps, permission/menu, contract, test, version, install mode, VFER reuse and portable score verified. Marketplace giữ gate riêng.
```

**Nghiệm thu:** 100% group map nguồn hoặc roadmap; không chia tách giả package, không duplicate frontend framework

### J09 · Tự làm với AI

```text
Hub “Tự làm với AI”, phân đầu vào Idea/Excel/Docs/Screenshot/HTML/Repo; reuse existing skills. Mỗi skill có mẫu, prompt copy, prereq, pinned version, output/acceptance và demo/test. Chỉ dùng nội dung có quyền, không clone UI độc quyền.
```

**Nghiệm thu:** 6 entry paths; chạy ít nhất 1 skill demo thật mỗi loại nếu có; log tokens/time chỉ khi đo

### J10 · Prompt theo việc

```text
Xây prompt task theo app/case/module: inspect repo/contracts/BA/Silk, reuse trước, state gaps, isolated branch, tests, expected/actual, no secrets, no accounting duplication. Nút copy trả prompt đầy đủ không chỉ repo link.
```

**Nghiệm thu:** >=3 prompt/app ưu tiên + mỗi case pilot, chạy thử bằng agent thật, receipts

### J11 · Form yêu cầu bổ sung

```text
Form mô tả yêu cầu bằng ngôn ngữ phổ thông (loại DN, việc cần, luồng hiện tại, kỳ vọng, app/version, mẫu đã ẩn dữ liệu); chuyển thành backlog issue có scope/owner/acceptance, preview trước khi gửi, consent và receipt.
```

**Nghiệm thu:** 3 test submissions staging, không lộ dữ liệu, tracked next action; không hứa thời hạn chưa có

### J12 · Kết nối phần mềm khác

```text
Làm trang “Kết nối với phần mềm khác”: recipes Kiot↔Kế Toán, Cake↔Kiot/Kế Toán, module mua/kho/hóa đơn. Pin contract/version, tenant/scope, auth, mapping ID, idempotency, retries, accounting gate, test. Nếu chưa integrated label rõ.
```

**Nghiệm thu:** Evidence E2E hoặc blocker; diagrams đúng ranh giới; không đề xuất app ghi thẳng ledger, không dùng chung DB tùy tiện

### J13 · Bộ kiểm thử

```text
Test kit cho mỗi case: sample data/expected, UI checklist, lint/typecheck/unit/property/E2E đúng repo, permission negative tests/isolation, reconciliation; failed cases → Failure Ledger hiện có → regression → Silk/Open BA nếu có tri thức mới.
```

**Nghiệm thu:** Receipt SHA/version/env/actual; reproducible independent, không thêm ledger

### J14 · Hồ sơ cho CEO và Sales

```text
Tạo CEO/sales readiness: fit/gap, module status, chi phí license/hạ tầng/AI/support, migration, backup/restore/export, UAT, deployment/rollback, FAQ & thông tin hỗ trợ rõ. Giữ cam kết chỉ trong phạm vi đã được duyệt.
```

**Nghiệm thu:** 3 app fit-checklist; audit claim; test contact/lead; không gán preview production

### J15 · Ngôn ngữ, SEO, liên kết

```text
Rà VI/EN, menu mobile/desktop, canonical, aliases, meta/sitemap/search/LLM discovery, trial/install return; status sinh từ nguồn hiện hữu, kiểm no orphan/dead link.
```

**Nghiệm thu:** Crawl pass, 0 broken critical CTA, 0 unqualified claim, 0 current-brand drift; exceptions historical IDs

### J16 · Báo cáo trước và sau

```text
Tạo báo cáo UJS before/after theo từng item + role/app score, evidence, coverage, owner, blocker; reuse report/projection có sẵn, không sinh technical trust score giả. Chạy usability test mới, security/accessibility/mobile smoke + PR/staging.
```

**Nghiệm thu:** >=95 verified + hard gates hoặc gap cụ thể; deploy khi được phép, production smoke sau deploy
