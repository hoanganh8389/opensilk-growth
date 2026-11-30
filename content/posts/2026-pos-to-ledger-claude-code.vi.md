# Làm POS bằng Claude Code mà ghi sổ kế toán thật

*Bản nháp cho Viblo và các nhóm dev Việt. Từ khoá chính: "Build a POS system with Claude Code". Bản tiếng Anh: [2026-pos-to-ledger-claude-code.md](2026-pos-to-ledger-claude-code.md).*

Nhờ coding agent làm POS, bạn được một màn bán hàng đẹp. Hỏi đơn bán đi đâu trong sổ sách, bạn nhận về một bảng `journal_entries` tự chế: không có chứng từ gốc, sửa sai là sửa lịch sử, và một đơn có thể bị ghi hai lần khi retry.

Đó là chỗ AI đốt token và cũng là chỗ nó hỏng âm thầm. Luật kế toán không nên để agent viết lại ở mỗi dự án.

## Ý tưởng

Đưa cho agent một lõi kế toán đã thi hành sẵn các luật, rồi để nó chỉ viết phần POS. Lõi đó là [open-ketoan](https://github.com/hoanganh8389/open-ketoan). [OpenSilk Accounting Kit](https://github.com/hoanganh8389/opensilk-accounting-kit) ghim nó ở một commit đã kiểm và cho agent biết cái gì có sẵn, để nó lập kế hoạch dùng lại thay vì sinh ra một sổ cái.

Bốn nguyên tắc lõi thi hành cho mọi ứng dụng ghi sổ vào nó:

1. Không có chứng từ hợp lệ thì không có bút toán.
2. Sổ cái chỉ ghi thêm; sai thì sửa bằng chứng từ điều chỉnh hoặc đảo.
3. Một cổng ghi sổ duy nhất cho giao diện, POS, API và AI.
4. Kế toán sở hữu việc ánh xạ tài khoản. POS gửi loại chứng từ và mã danh mục, không bao giờ chọn tài khoản nợ/có.

## Thử ngay

```bash
git clone https://github.com/hoanganh8389/opensilk-accounting-kit.git
node opensilk-accounting-kit/tools/opensilk.mjs plan --project ./my-shop --need pos-to-ledger,purchasing-inventory
```

`plan` chỉ đọc và in JSON. Trên dự án trống, nó ghim nguồn (`open-ketoan` `v0.1.0`, GPL-2.0-or-later) và liệt kê phần dùng lại, mỗi mục kèm trạng thái trung thực:

| Dùng lại | Trạng thái |
| --- | --- |
| Ghi sổ POS bốn bước, có mẫu chạy được | có sẵn |
| Cổng ghi sổ duy nhất: gửi chứng từ, kiểm trước, ghi thử | có sẵn |
| Mỗi lần từ chối đều có mã, cách sửa và căn cứ pháp lý | có sẵn |
| Giá vốn: bình quân tháng (FIFO nằm trong lộ trình) | một phần |

Rồi mở `my-shop` trong Claude Code và nói:

```text
Dùng skill opensilk-accounting để ghi sổ mọi đơn bán và trả hàng của POS, đúng một lần.
Lập kế hoạch trước, hỏi trước khi cài hay sửa gì, và chỉ báo xong khi các phép kiểm của lõi qua.
```

Cài skill mà không cần clone gì thêm:

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start
```

Agent xin duyệt, lấy nguồn đã ghim về ở chế độ chỉ đọc, chỉ đọc các file mà kế hoạch liệt kê, viết module POS của bạn, và kết thúc bằng `verify` cùng test của bạn.

## Tiết kiệm token ở đâu (và điều gì chưa được chứng minh)

Agent không sinh sổ cái, không bịa endpoint, và không đọc cả repo: nó chỉ đọc các file mà kế hoạch nêu. Đó là cơ chế đằng sau mục tiêu giảm tới 90% token của OpenSilk. **Đó là mục tiêu, chưa phải kết quả đo.** Phương pháp công khai ở [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks); kết quả chỉ được đăng ở đó sau khi có ít nhất năm lượt qua nghiệm thu mỗi nhánh.

## Giới hạn cần biết

- Bộ quy tắc hiện có là của **Việt Nam** (TT99). Hệ thống tài khoản và thuế của nước khác chưa có; agent sẽ nói rõ thay vì tự bịa.
- open-ketoan là bản phát hành thử sớm (`v0.1.0`). Giá vốn tính bình quân tháng; FIFO còn trong kế hoạch.
- Chưa có tính giá thành sản xuất.

Mọi thứ là mã nguồn mở và dữ liệu nằm trong cơ sở dữ liệu của bạn. Nếu bạn thử, hãy báo chỗ nào hỏng: issue được chào đón tại [kit](https://github.com/hoanganh8389/opensilk-accounting-kit/issues).
