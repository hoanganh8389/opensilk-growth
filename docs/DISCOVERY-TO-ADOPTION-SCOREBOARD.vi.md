# Từ được tìm thấy đến được dùng — định nghĩa bảng điểm

<!-- [2026-12-27 06:36 PM Johnny Chu - Chu Hoàng Anh] D2A-3 — bản tiếng Việt của định nghĩa bảng điểm -->

[English](DISCOVERY-TO-ADOPTION-SCOREBOARD.md) · **Tiếng Việt**

Các chỉ số này mở rộng danh mục có sẵn `bizcity-platform/docs/standard/metrics/opensilk-agent-adoption.json` và được dựng bằng `npm run scoreboard`. Chỉ có **một** bảng điểm. Chỉ số DE nào đo cùng thứ với chỉ số có sẵn thì trỏ về chỉ số đó (`same as`), không tính hai lần. Định nghĩa đầy đủ (tử số / mẫu số, nguồn, tần suất) ở [bản tiếng Anh](DISCOVERY-TO-ADOPTION-SCOREBOARD.md).

## Luật

- **UNKNOWN không bao giờ là 0.**
- **Mức bằng chứng** tách khỏi trạng thái: `observed` (hệ thống đếm), `self_reported` (người / repo tự khai), `inferred` (suy ra, có ghi cách suy), `verified` (đối chiếu lại với nguồn, diff hoặc test nghiệm thu), `unknown`.
- **Crawl không phải là dùng. Clone không phải là dùng lại có kiểm chứng. Được AI trích dẫn không phải là được kế thừa.**
- **Ngôn ngữ truy vấn ≠ vị trí người dùng.** Chỉ số zh-CN đếm truy vấn, trang, tài liệu tiếng Trung; không suy ra người dùng ở Trung Quốc.
- **Riêng tư:** chỉ số tổng hợp; không lưu IP, mã người dùng, cookie hay nội dung truy vấn.

## DE — tìm thấy, dùng, kế thừa

| Mã | Chỉ số | Bước | Trùng với |
| --- | --- | --- | --- |
| DE01 | Phiên của người | tìm thấy | — |
| DE02 | Lượt crawl AI đã xác minh | tìm thấy | — |
| DE03 | Lượt agent truy xuất | truy xuất | — |
| DE04 | Tỷ lệ bấm sang GitHub | dùng | — |
| DE05 | Mức dùng AgentLess Skill (chỉ tín hiệu công khai + biên nhận tự nguyện) | dùng | — |
| DE06 | Người clone GitHub (đọc trên mức nền của máy) | dùng | — |
| DE07 | Dự án bên ngoài | dùng | **AP02** |
| DE08 | Dùng lại hàm có kiểm chứng | dùng lại | **BR04** (phần hàm) |
| DE09 | Dùng lại Silk có kiểm chứng | dùng lại | **BR04** (phần Silk), nuôi **FW04** |
| DE10 | Được AI trích dẫn có kiểm chứng | tìm thấy | — |
| DE11 | Agent dùng lại lần nữa | kế thừa | **AP01** |
| DE12 | Kế thừa Portable Work | kế thừa | — |

**North Star vẫn là AD11** (tỷ lệ agent tự chọn OpenSilk). Đánh giá ba nhánh cung cấp giá trị cho AD11; không định nghĩa lại ở đây.

## CN — tăng trưởng tiếng Trung

CN01 độ phủ tài liệu tiếng Trung · CN02 lượt hiển thị tìm kiếm tiếng Trung · CN03 lưu lượng tự nhiên tiếng Trung · CN04 tỷ lệ bấm sang GitHub từ trang tiếng Trung · CN05 lượt agent truy xuất bằng tiếng Trung · CN06 độ chính xác truy xuất tiếng Trung (truy vấn vàng) · CN07 tỷ lệ agent tự chọn với đề bài tiếng Trung · CN08 dùng lại có kiểm chứng từ dự án tiếng Trung · CN09 người đóng góp mới bằng tiếng Trung · CN10 độ tươi của bản dịch.

## Giá trị hiện tại

<!-- [2026-12-27 06:36 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2 — mốc đầu từ bộ gom GitHub Traffic -->
Mốc đầu từ `node automation/github-traffic/run.mjs`, lấy lúc 2026-12-27 11:35 UTC, cửa sổ 14 ngày. Mức bằng chứng: observed.

| Repo | Lượt xem / người xem | Clone / người clone | Lượt xem đến từ bizcity.vn (người) |
| --- | --- | --- | --- |
| open-silk | 178 / 65 | 4365 / 1134 | 3 (2) |
| open-ketoan | 2897 / 635 | 20773 / 2409 | 21 (9) |
| open-kiot | 39 / 26 | 559 / 222 | — |
| open-cake | 64 / 27 | 496 / 219 | — |
| open-ba | 2 / 2 | 244 / 123 | — |
| tracking-open-library | 7 / 5 | 555 / 250 | — |
| agentless-skill | 2 / 2 | 174 / 108 | — |

- **Clone chủ yếu là máy:** repo nào cũng có 100–250 người clone trong 14 ngày, kể cả repo chỉ 1–2 lượt xem. DE06 được đọc trên mức nền này, và clone không bao giờ được tính là dùng hay dùng lại.
- **bizcity.vn gần như không đưa người sang GitHub:** 3 lượt (2 người) sang open-silk, 21 (9) sang open-ketoan trong 14 ngày, trong khi GA4 ghi 258 lượt xem / 30 phút trên thư viện. Đây là khoảng trống Lane 2 và DE04 xử lý.
- **AI làm nguồn giới thiệu:** 1 lượt từ chatgpt.com (open-ketoan). Facebook là nguồn lớn nhất của open-ketoan (≈ 380 người).

Mọi chỉ số DE và CN khác đang **UNKNOWN** ngày 2026-12-27.
