# Kế hoạch nội dung bán lẻ: 12 tuần

[English](CONTENT-PLAN.md) · Nguồn tuyên bố: [RETAIL-LEADERSHIP](../../docs/RETAIL-LEADERSHIP.vi.md) · Trạng thái: **bản nháp; đăng cần chủ duyệt**

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — PR D: kế hoạch nội dung cho định vị dẫn đầu bán lẻ. Mọi bài qua cổng tuyên bố (test/retail-content.test.mjs). -->

Mục tiêu: xây niềm tin vào Johnny Chu (Chu Hoàng Anh), chuyên gia setup hệ thống kế toán bán lẻ, và vào Bizcity Open như một lựa chọn mã nguồn mở cho chuỗi bán lẻ. Mọi bài đều quay về sợi chỉ đỏ: **sổ đúng, dữ liệu của mình**.

## Ai đọc, họ cần gì

| Người đọc | Họ quan tâm | Nói bằng |
| --- | --- | --- |
| Chủ chuỗi, nhà đầu tư | Kiểm soát, lớn lên không rối, làm chủ hệ thống | Kết quả kinh doanh, rủi ro, chi phí |
| CFO, kế toán trưởng | Giá vốn đúng, đối soát, khoá sổ | Thuật ngữ kế toán, không dùng từ nội bộ |
| Giám đốc vận hành | Cửa hàng, tồn kho, đổi trả, kênh bán | Luồng việc và checklist |
| Chủ kinh doanh TMĐT | Đối soát sàn và COD | Từ đơn hàng đến sổ cái, dòng tiền |
| Chuyên gia setup, dev | Phương pháp, dùng lại, mã nguồn | Lệnh, đặc tả, test |

## Sáu trụ cột nội dung và bằng chứng cần có

| Trụ cột | Ví dụ chủ đề | Bằng chứng cần có |
| --- | --- | --- |
| Làm chủ setup hệ thống | Chuỗi đi từ POS đến sổ cái thì chuẩn hóa gì trước | Sơ đồ, checklist triển khai, đặc tả nghiệp vụ |
| Kế toán đúng | Vì sao doanh thu đúng mà giá vốn vẫn sai | Bộ ca kiểm thử, ví dụ tính |
| Kỹ thuật quy mô lớn | Benchmark 100.000 đơn/ngày phải đo gì (mục tiêu, chưa đo) | Phương pháp, lượt chạy, độ trễ, đối soát, lỗi |
| Tự chủ | Đổi POS mà vẫn giữ sổ và dữ liệu | Hợp đồng tích hợp, xuất dữ liệu, demo chuyển đổi |
| Case study | Từ một cửa hàng lên chuỗi | Hồ sơ case được phép công bố |
| Chuyên gia và cộng đồng | Làm chủ nghiệp vụ trước khi dùng AI | Sổ tay, skill, bài thực hành |

## Lịch

| Tuần | Bài | Người đọc | Trụ cột | Cụm từ khoá | Kênh | Sẵn sàng khi |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Setup chuỗi bán lẻ từ POS đến sổ cái: mười thứ cần chuẩn hóa trước | Chủ chuỗi, vận hành | Setup | `retail-accounting-setup` | bizcity.vn, nhóm Facebook | [Checklist pilot](PILOT-CHECKLIST.vi.md) đã duyệt |
| 2 | Doanh thu đúng, giá vốn sai: năm nguyên nhân ở chuỗi | CFO, kế toán | Kế toán đúng | `retail-accounting-automation` | bizcity.vn, nhóm kế toán | Ví dụ được kế toán kiểm |
| 3 | Một đơn hàng, năm bút toán: từ đơn hàng đến sổ cái | Kế toán, dev | Kế toán đúng | `order-to-ledger` | Viblo, dev.to | Ví dụ chạy trên open-ketoan |
| 4 | Đổi POS, giữ nguyên sổ | Chủ chuỗi, CFO | Tự chủ | `open-retail-accounting-vn` | bizcity.vn | Đã quay demo xuất / chuyển dữ liệu |
| 5 | Đối soát cửa hàng, sàn và COD không cần bảng tính | TMĐT, kế toán | Kế toán đúng | `retail-accounting-automation` | bizcity.vn, nhóm TMĐT | Ví dụ đối soát |
| 6 | Benchmark 100.000 đơn/ngày phải đo gì (mục tiêu, chưa đo) | CFO, dev | Quy mô lớn | `high-volume-retail` | bizcity.vn, Viblo | Phương pháp ở §4 sổ tay |
| 7 | Phỏng vấn Johnny Chu (Chu Hoàng Anh) về phương pháp setup bán lẻ | Chủ chuỗi, chuyên gia | Chuyên gia | `retail-accounting-setup` | Video, podcast | Chủ duyệt câu hỏi |
| 8 | Hộ kinh doanh bỏ thuế khoán: sổ sách đi thẳng từ quầy | Hộ kinh doanh | Tự chủ | `accounting` | Nhóm Facebook, Zalo OA | Nguồn [RED-THREAD](../../docs/RED-THREAD.vi.md) Đ2 còn mới |
| 9 | Case study 1 | Chủ chuỗi, CFO | Case | `retail-accounting-setup` | bizcity.vn | Có case `publication_approved`; nếu chưa, đăng bài đi qua checklist pilot |
| 10 | 0 đồng bản quyền không phải 0 đồng chi phí: một hệ thống bán lẻ mở tốn những gì | Chủ chuỗi, CFO | Tự chủ | `open-retail-accounting-vn` | bizcity.vn | [Báo cáo giấy phép](../../reports/license-scope.md) còn mới; hạ tầng và dịch vụ báo giá riêng |
| 11 | Chúng tôi đếm GitHub stars của dự án bán lẻ, kế toán thế nào | Dev, báo chí | Chuyên gia | `open-retail-accounting-vn` | GitHub, Viblo | Cohort đã duyệt; nếu chưa, chỉ đăng phương pháp, không nêu hạng |
| 12 | Mười hai tuần bằng con số: bảng chỉ số bán lẻ | Tất cả | Tất cả | — | bizcity.vn, GitHub | [Bảng chỉ số bán lẻ](../../reports/retail-scoreboard.vi.md) đã cập nhật; chưa đo vẫn ghi chưa đo |

## Luật cho mọi bài

- Mỗi bài một cụm từ khoá; cụm đó nằm ở tiêu đề hoặc đoạn đầu. Không nhồi.
- Dùng `publicForm` của từng trụ cột trong `brand/messaging.json › retailLeadership` cho tới khi có bằng chứng. Hạng star đã công bố cho tập khảo sát (2026-12-09): trích kèm phạm vi, chữ "tập khảo sát", ngày và link reports/retail-star-ranking, làm mới trong 90 ngày.
- Không nêu tên khách, hạng ngành hay số liệu khi chưa có hồ sơ case được phép công bố.
- Tiếng Việt viết tự nhiên, không dịch máy. Bài cho kế toán dùng thuật ngữ kế toán.
- Chạy phép thử sợi chỉ đỏ (RED-THREAD §7) và cổng tuyên bố trước khi xin duyệt; ghi mỗi lần đăng vào `reports/seeding.md`.

## Vòng quay

Triển khai thật → đặc tả nghiệp vụ → test → bằng chứng → case study → skill hoặc sổ tay → khách mới → triển khai tiếp. Xây năng lực trước; nội dung kể lại năng lực đó.
