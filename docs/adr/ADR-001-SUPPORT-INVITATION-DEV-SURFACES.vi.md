# ADR-001 — Lời mời ủng hộ chỉ hiện ở màn của lập trình viên và IT

[English](ADR-001-SUPPORT-INVITATION-DEV-SURFACES.md) · **Tiếng Việt**

<!-- [2026-12-07 10:42 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — tiếp nhận bản nháp "Bizcity Open Growth Standard v1" của chủ (2026-12-07), thu hẹp về màn của lập trình viên / IT. -->

| | |
| --- | --- |
| Trạng thái | Đã duyệt (chủ, 2026-12-07) <!-- [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 --> |
| Ngày | 2026-12-07 |
| Chủ sở hữu | opensilk-growth (xuất bản). Kiểm tuân thủ lúc chạy thuộc bizcity-platform và từng repo sản phẩm. |
| Nguồn | Bản nháp của chủ "BIZCITY OPEN GROWTH STANDARD v1.0" (2026-12-07); chỉ đạo của chủ: "tế nhị — chỉ hiện ở chỗ dev, IT làm việc: bàn soi, trace lỗi, phần kỹ thuật". |
| Liên quan | [Chuẩn GEO](../GEO.vi.md) · [Phân phối](../DISTRIBUTION.vi.md) · `brand/messaging.json` · `schema/geo-manifest.schema.json` |

## 1. Bối cảnh

Các sản phẩm OpenSilk (open-ketoan, open-cake, open-kiot, open-setup, Clone Everything, các skill) là mã nguồn mở và lớn lên nhờ cộng đồng ủng hộ: Star, issue, spec, pull request. Bản nháp của chủ yêu cầu mọi sản phẩm mời ủng hộ một cách tự nguyện, sau khi người dùng đã nhận được giá trị.

Bản nháp đặt lời mời sau **thành công nghiệp vụ** đầu tiên (bán thử một đơn trên open-kiot, chạy xong kịch bản kế toán mẫu trên open-ketoan). Người nhìn màn đó là chủ cửa hàng, kế toán, thu ngân. Họ không dùng GitHub, và lời mời ở đó giống quảng cáo chen vào công cụ làm việc. Người làm được việc đó (lập trình viên, người tích hợp, IT) lại làm việc ở chỗ khác: CLI, kiểm sức khoẻ, bàn soi, trace lỗi, self-check, README.

Phần nghiên cứu của bản nháp:

- GitRanks hiện một lời nhắn cá nhân tắt được, một nút "Star on GitHub" bấm tay và một bước kiểm Star tuỳ chọn ở máy chủ. Mới đọc giao diện, chưa đọc backend. Nguồn: [auth.config.ts](https://github.com/gitranks/gitranks-ui/blob/main/auth.config.ts), [refresh-messages.ts](https://github.com/gitranks/gitranks-ui/blob/main/components/refresh-dialogs/refresh-messages.ts), [route daily-refresh](https://github.com/gitranks/gitranks-ui/blob/main/app/api/daily-refresh/route.ts). Đây là mẫu tham khảo UX, không phải tiền lệ tuân thủ.
- GitHub cấm thao túng thứ hạng và tương tác giả, tương tác đổi quyền lợi: [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies). Star không bao giờ được mở khoá mã, cài đặt, cập nhật, hỗ trợ hay tính năng nào.

## 2. Quyết định

### 2.1 Lời mời được hiện ở đâu

**Phép thử cho mọi màn:** người thường dùng màn này có hiểu chữ "GitHub" không? Không hiểu thì không hiện.

| Được hiện (dev / IT) | Không bao giờ |
| --- | --- |
| Kết quả CLI sau khi kiểm sức khoẻ, kiểm cài đặt (`doctor`, `health`, bước kiểm cuối của open-setup / UAR), `--version`, `--help` | Kênh khách hàng: câu trả lời trên Zalo, Messenger, webchat |
| Bàn soi, màn gỡ lỗi (ví dụ bàn soi webhook, binding) | Ứng dụng của người dùng cuối: chat, hộp thư, sổ, POS, báo cáo, kho tri thức |
| Phần "chi tiết kỹ thuật" thu gọn của một lỗi | Câu `message` / `hint` mà người dùng đọc |
| Dòng cuối bảng self-check trên trình duyệt (`docs/tools/*selfcheck.js`) | File, tài liệu giao cho người dùng (Word, Excel, PDF, bản xuất) |
| Bảng điều khiển vận hành, màn trace | Kết quả skill giao cho người dùng nghiệp vụ, hoặc giữa một chuỗi agent |
| README, CONTRIBUTING, release note | Màn làm quen, đăng ký, thanh toán, mọi hộp thoại chặn thao tác |

### 2.2 Lời mời hành xử thế nào

1. **Một dòng nhẹ, sau một thành công kỹ thuật.** Hiện sau khi kiểm đạt hoặc sau khi đã hiện trace, không bao giờ trước khi dev có thứ họ cần.
2. **Một lần cho mỗi sản phẩm, tắt được, nhớ ở máy.** Trình duyệt: `localStorage` hoặc user meta. CLI: một file trong thư mục cấu hình của người dùng. Không gửi gì lên máy chủ.
3. **Công tắc tắt.** `OPENSILK_NO_SUPPORT=1` ẩn ở mọi nơi. CLI không in gì khi có biến `CI` hoặc stdout không phải TTY. Không chặn, không chờ nhập, không tự mở trình duyệt.
4. **Đường link, không phải API.** "Star on GitHub" và "Báo lỗi" là link thường tới repo gốc, mở tab mới. Không đăng nhập, không OAuth, không kiểm Star, sản phẩm không gọi `api.github.com`.
5. **Không thưởng, không phạt.** Star, không Star, bỏ Star hay tắt lời mời đều không đổi gì trong phần mềm: không tính năng, hạn mức, mức hỗ trợ, bản cập nhật hay dữ liệu nào phụ thuộc vào nó.
6. **Không đo đếm.** Không đếm lượt thấy, lượt bấm, lượt tắt. Tăng trưởng chỉ đo từ số liệu công khai tổng hợp (Star, issue, PR, traffic) như ở [Phân phối](../DISTRIBUTION.vi.md).
7. **Nằm ngoài lõi.** Lời mời là mã trình bày ở rìa sản phẩm. Runtime OpenSilk, nhân kế toán và UAR không phụ thuộc vào nó; gỡ đi không cần di trú.
8. **Lời thật.** Câu chữ lấy từ `brand/messaging.json`. Không bịa câu chuyện khởi nguồn, người đóng góp, con số hay lời bảo chứng; không "được tin dùng"; không đưa số Star vào lời mời; áp chính sách tuyên bố.

### 2.3 Ví dụ (CLI)

```text
✔ health: 12/12 PASS · open-ketoan 1.4.2 · MIT
  Built in the open by the OpenSilk maintainers — star it or report an issue:
  https://github.com/<owner>/open-ketoan   (hide: OPENSILK_NO_SUPPORT=1)
```

`<owner>/<repo>` là repo gốc theo `registry/repositories.json`; bản fork vẫn trỏ về repo gốc và có thể thêm dòng của mình bên dưới.

### 2.3a Đích Star (bổ sung, chủ 2026-12-07) <!-- [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 -->

Mọi lời mời Star, ở mọi repo và mọi màn, đều dẫn về **open-silk** (`brand/messaging.json › support.starRepo`): một chỗ để ủng hộ cả họ OpenSilk. "Báo lỗi" vẫn dẫn về chính repo người đọc đang xem, vì lỗi thuộc repo đó. Trong `docs/geo.json › support.repository` chấp nhận cả open-silk lẫn upstream chuẩn.

### 2.4 Dữ liệu nằm ở đâu (không thêm registry)

- Câu chữ (VI + EN, bản ngắn và bản dài): mục `support` trong `brand/messaging.json`.
- Thông tin từng repo: đối tượng `support` tuỳ chọn trong `docs/geo.json`, thêm vào `schema/geo-manifest.schema.json`: `{ "repository": "<owner>/<repo>", "surfaces": ["cli", "inspector", "error_details", "selfcheck"], "issues_url": "…", "contributing": "CONTRIBUTING.md" }`. `surfaces` chỉ nhận các màn dev / IT ở §2.1.
- File `growth.yaml` riêng của bản nháp **không** được dùng: nó trùng với `docs/geo.json` và registry.

## 3. Hoãn lại (không thuộc quyết định này)

Đăng nhập GitHub, kiểm Star ở máy chủ, "developer workspace" và lời cảm ơn người ủng hộ (GROW-004, §6 và các dòng dịch vụ hosted ở §5 của bản nháp) cần dịch vụ định danh, chỗ lưu token, thông báo quyền riêng tư và một lần xem xét riêng. Chúng chỉ quay lại bằng một ADR khác, kèm bằng chứng rằng đường link thường là chưa đủ. Nếu quay lại, giữ nguyên luật của bản nháp: chỉ quyền đọc `Starring: read`, không bao giờ `PUT`/`DELETE` vào endpoint starring, chỉ kiểm khi người dùng yêu cầu, và kết quả dịch vụ hosted như nhau dù có Star hay không.

## 4. Kiểm tuân thủ (thêm vào `npm run audit`)

Audit chỉ được kiểm thông tin xuất bản:

- `docs/geo.json › support.repository` khớp repo gốc trong registry;
- `support.surfaces` chỉ chứa màn dev / IT được phép;
- repo có ghi công tắc tắt (`OPENSILK_NO_SUPPORT`) ở nơi có lời mời.

Audit không bao giờ đọc Star của ai và không bao giờ biến Star thành điều kiện phát hành.

## 5. Triển khai (bốn bước)

1. **Hợp đồng** — xong 2026-12-07 (PR #16). ADR này, mục `support` trong `brand/messaging.json`, đối tượng `support` trong schema GEO, kiểm tra trong audit (opensilk-growth).
2. **Thử ở một CLI** — dòng cuối lệnh `doctor` / health của một sản phẩm; bằng chứng: kết quả có và không có `OPENSILK_NO_SUPPORT`, kết quả khi `CI=1` (trống).
3. **Mở sang bàn soi và self-check** — chân trang bàn soi, dòng cuối bảng self-check, phần "chi tiết kỹ thuật" thu gọn của lỗi; bằng chứng: ảnh chụp, và danh sách các màn người dùng cuối đã kiểm là không có gì.
4. **Ghi nhận** — các repo sản phẩm khai `support` trong `docs/geo.json`; audit đạt; ADR này chuyển sang Accepted kèm link bằng chứng.

## 6. Hệ quả

- Người dùng nghiệp vụ không bao giờ thấy thông điệp tăng trưởng; lời mời đến đúng người có thể Star, báo lỗi hay đóng góp.
- Độ phủ nhỏ hơn so với hiện ở mọi ứng dụng. Chấp nhận: một dòng thật ở đúng chỗ đáng giá hơn một lời mời bị người đọc sai bấm tắt.
- Không rủi ro chính sách GitHub, không thêm dịch vụ, không dữ liệu cá nhân, không có gì phải gỡ khỏi lõi về sau.
